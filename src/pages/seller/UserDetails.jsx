import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { useParams, Link } from "react-router-dom";
import toast from "react-hot-toast";

// Chart Components
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';

const UserDetails = () => {
  const { userId } = useParams();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const { axios } = useContext(AppContext);

  const COLORS = ['#6366f1', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#ec4899'];

  useEffect(() => {
    console.log("UserId from params:", userId);
    fetchUserDetails();
  }, [userId]);

  const fetchUserDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const { data } = await axios.get(`/api/admin/users/details/${userId}`);
      
      if (data.success) {
        setUserData(data.data);
      } else {
        setError(data.message || "Failed to load user details");
        toast.error(data.message || "Failed to load user details");
      }
    } catch (error) {
      console.error("Error fetching user details:", error);
      setError(error.message);
      
      if (error.code === 'ERR_NETWORK') {
        toast.error("Cannot connect to server. Please check if backend is running.");
      } else if (error.response) {
        if (error.response.status === 401) {
          toast.error("You are not authorized. Please login as seller.");
        } else if (error.response.status === 404) {
          toast.error("User not found");
        } else {
          toast.error(`Server error: ${error.response.data?.message || error.response.status}`);
        }
      } else {
        toast.error(`Error: ${error.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading user details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <Link
          to="/seller/users"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition mb-6"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Users
        </Link>
        
        <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg">
          <h3 className="font-medium text-lg mb-2">Error Loading User</h3>
          <p className="mb-4">{error}</p>
          <div className="space-x-4">
            <button
              onClick={fetchUserDetails}
              className="bg-red-100 px-4 py-2 rounded hover:bg-red-200 transition"
            >
              Try Again
            </button>
            <Link
              to="/seller/users"
              className="bg-gray-100 px-4 py-2 rounded hover:bg-gray-200 transition inline-block"
            >
              Go Back
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="p-6 text-center">
        <p className="text-gray-500">No user data available</p>
        <Link to="/seller/users" className="text-indigo-600 hover:text-indigo-900 mt-4 inline-block">
          Back to Users
        </Link>
      </div>
    );
  }

  const { user, addresses, statistics } = userData;

  return (
    <div className="p-6 w-full">
      {/* Header with Back Button */}
      <div className="flex items-center gap-4 mb-6">
        <Link
          to="/seller/users"
          className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 transition"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Users
        </Link>
      </div>

      {/* User Header Card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="h-20 w-20 bg-indigo-100 rounded-full flex items-center justify-center">
            <span className="text-3xl text-indigo-600 font-bold">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </span>
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{user?.name || "No Name"}</h1>
            <p className="text-gray-600">{user?.email}</p>
            <div className="flex flex-wrap gap-4 mt-2">
              <span className="text-sm text-gray-500">
                Joined: {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "N/A"}
              </span>
              <span className="text-sm text-gray-500">
                User ID: {user?._id}
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            <span className={`px-3 py-1 rounded-full text-sm ${
              statistics?.customerMetrics?.churnRisk === 'Low' ? 'bg-green-100 text-green-700' :
              statistics?.customerMetrics?.churnRisk === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
              'bg-red-100 text-red-700'
            }`}>
              Churn Risk: {statistics?.customerMetrics?.churnRisk || 'Unknown'}
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <div className="flex gap-4 overflow-x-auto">
          {['overview', 'orders', 'addresses', 'analytics', 'algorithms'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 font-medium text-sm capitalize whitespace-nowrap transition ${
                activeTab === tab
                  ? 'text-indigo-600 border-b-2 border-indigo-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="w-full">
        {/* Overview Tab - Your existing overview code */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p className="text-sm text-gray-500">Total Orders</p>
                <p className="text-2xl font-bold">{statistics?.totalOrders || 0}</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p className="text-sm text-gray-500">Total Spent</p>
                <p className="text-2xl font-bold">${(statistics?.totalSpent || 0).toFixed(2)}</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p className="text-sm text-gray-500">Avg Order Value</p>
                <p className="text-2xl font-bold">${(statistics?.avgOrderValue || 0).toFixed(2)}</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p className="text-sm text-gray-500">Account Age</p>
                <p className="text-2xl font-bold">{statistics?.customerMetrics?.accountAge || 0} months</p>
              </div>
            </div>

            {/* Charts */}
            {statistics?.monthlySpending && statistics.monthlySpending.length > 0 && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="font-semibold mb-4">Monthly Spending</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={statistics.monthlySpending}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <Tooltip />
                        <Area type="monotone" dataKey="amount" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {statistics?.ordersByStatus && Object.keys(statistics.ordersByStatus).length > 0 && (
                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-semibold mb-4">Orders by Status</h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={Object.entries(statistics.ordersByStatus).map(([name, value]) => ({ name, value }))}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                            outerRadius={80}
                            dataKey="value"
                          >
                            {Object.entries(statistics.ordersByStatus).map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Customer Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-semibold text-indigo-600 mb-3">Payment Summary</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Paid Orders:</span>
                    <span className="font-medium text-green-600">{statistics?.paidOrders || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Pending:</span>
                    <span className="font-medium text-yellow-600">{statistics?.pendingOrders || 0}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-semibold text-green-600 mb-3">Customer Value</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Monthly Avg:</span>
                    <span className="font-medium">${(statistics?.customerMetrics?.monthlyAverage || 0).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Projected Annual:</span>
                    <span className="font-medium">${(statistics?.customerMetrics?.projectedAnnualValue || 0).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Lifetime Value:</span>
                    <span className="font-medium text-purple-600">${(statistics?.customerMetrics?.lifetimeValue || 0).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-semibold text-orange-600 mb-3">Payment Methods</h3>
                <div className="space-y-2">
                  {statistics?.paymentMethods && Object.entries(statistics.paymentMethods).map(([method, count]) => (
                    <div key={method} className="flex justify-between">
                      <span className="text-gray-500">{method}:</span>
                      <span className="font-medium">{count}</span>
                    </div>
                  ))}
                  {(!statistics?.paymentMethods || Object.keys(statistics.paymentMethods).length === 0) && (
                    <p className="text-gray-400 text-sm">No payment data</p>
                  )}
                </div>
              </div>
            </div>

            {/* Favorite Products */}
            {statistics?.favoriteProducts && statistics.favoriteProducts.length > 0 && (
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-semibold mb-4">Favorite Products</h3>
                <div className="space-y-3">
                  {statistics.favoriteProducts.map((product, index) => (
                    <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                      <span className="text-lg font-bold text-gray-400 w-6">#{index + 1}</span>
                      <div className="flex-1">
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-gray-500">Quantity: {product.quantity}</p>
                      </div>
                      <p className="font-semibold">${(product.totalSpent || 0).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Orders Tab - Your existing orders code */}
        {activeTab === 'orders' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-semibold">Order History</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Payment</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Items</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {userData?.orders && userData.orders.length > 0 ? (
                    userData.orders.map((order) => (
                      <tr key={order._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm font-mono">#{order._id?.slice(-8) || 'N/A'}</td>
                        <td className="px-6 py-4 text-sm">{order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'N/A'}</td>
                        <td className="px-6 py-4 text-sm font-medium">${(order.amount || 0).toFixed(2)}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                            order.status === 'Cancelled' ? 'bg-red-100 text-red-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>
                            {order.status || 'N/A'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            order.isPaid ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {order.isPaid ? 'Paid' : 'Pending'}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm">{order.items?.length || 0} items</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                        No orders found for this user
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Addresses Tab - Your existing addresses code */}
        {activeTab === 'addresses' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {addresses && addresses.length > 0 ? (
              addresses.map((address, index) => (
                <div key={address._id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-semibold">Address {index + 1}</h3>
                    <span className="text-xs text-gray-400">ID: {address._id?.slice(-8) || 'N/A'}</span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <p><span className="text-gray-500">Name:</span> {address.firstName} {address.lastName}</p>
                    <p><span className="text-gray-500">Email:</span> {address.email}</p>
                    <p><span className="text-gray-500">Phone:</span> {address.phone}</p>
                    <p><span className="text-gray-500">Address:</span> {address.street}, {address.city}, {address.state} {address.zipCode}</p>
                    <p><span className="text-gray-500">Country:</span> {address.country}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-2 text-center py-8 bg-white rounded-xl">
                <p className="text-gray-500">No addresses found for this user</p>
              </div>
            )}
          </div>
        )}

        {/* Analytics Tab - Your existing analytics code */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="font-semibold mb-4">Customer Lifetime Value Projection</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={[
                      { month: 6, value: (statistics?.customerMetrics?.monthlyAverage || 0) * 6 },
                      { month: 12, value: (statistics?.customerMetrics?.monthlyAverage || 0) * 12 },
                      { month: 24, value: (statistics?.customerMetrics?.monthlyAverage || 0) * 24 },
                      { month: 36, value: (statistics?.customerMetrics?.monthlyAverage || 0) * 36 },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" label={{ value: 'Months', position: 'insideBottom', offset: -5 }} />
                    <YAxis label={{ value: 'Projected Value ($)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h4 className="font-medium mb-2">Engagement Score</h4>
                <p className="text-3xl font-bold text-indigo-600">
                  {Math.min(100, Math.round(((statistics?.totalOrders || 0) / 10) * 100))}%
                </p>
                <p className="text-sm text-gray-500 mt-2">Based on order frequency</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h4 className="font-medium mb-2">Retention Probability</h4>
                <p className="text-3xl font-bold text-green-600">
                  {statistics?.customerMetrics?.churnRisk === 'Low' ? '85%' :
                   statistics?.customerMetrics?.churnRisk === 'Medium' ? '60%' : '30%'}
                </p>
                <p className="text-sm text-gray-500 mt-2">Likelihood to return</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h4 className="font-medium mb-2">Average Order Gap</h4>
                <p className="text-3xl font-bold text-purple-600">
                  {statistics?.totalOrders > 1 && statistics?.customerMetrics?.lastOrderDate ? 
                    Math.round((new Date(statistics.customerMetrics.lastOrderDate) - new Date(user?.createdAt)) / 
                    (1000 * 60 * 60 * 24 * statistics.totalOrders)) : 'N/A'} days
                </p>
                <p className="text-sm text-gray-500 mt-2">Time between orders</p>
              </div>
            </div>
          </div>
        )}

        {/* NEW: Algorithms Explanation Tab */}
        {activeTab === 'algorithms' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold mb-6">Mathematical Algorithms Used in User Analytics</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Algorithm 1: Churn Risk */}
                <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
                  <h4 className="font-bold text-lg mb-2 text-indigo-600">1. Churn Risk Algorithm</h4>
                  <p className="text-gray-600 text-sm mb-3">
                    Predicts the likelihood of a customer stopping purchases based on their last order date.
                  </p>
                  <div className="bg-white p-3 rounded border border-gray-200 mb-2">
                    <p className="font-mono text-sm">
                      <span className="text-indigo-600">if</span> daysSinceLastOrder &lt; 30 → <span className="text-green-600">"Low Risk"</span><br/>
                      <span className="text-indigo-600">else if</span> daysSinceLastOrder &lt; 60 → <span className="text-yellow-600">"Medium Risk"</span><br/>
                      <span className="text-indigo-600">else</span> → <span className="text-red-600">"High Risk"</span>
                    </p>
                  </div>
                  <p className="text-xs text-gray-400">Time Complexity: O(1) | Space Complexity: O(1)</p>
                  <p className="text-xs text-gray-500 mt-2">
                    <strong>Formula:</strong> daysSinceLastOrder = (currentDate - lastOrderDate) / (1000 * 60 * 60 * 24)
                  </p>
                </div>

                {/* Algorithm 2: Customer Lifetime Value (CLV) */}
                <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
                  <h4 className="font-bold text-lg mb-2 text-indigo-600">2. Customer Lifetime Value (CLV)</h4>
                  <p className="text-gray-600 text-sm mb-3">
                    Predicts the total revenue a customer will generate over their entire relationship with the business.
                  </p>
                  <div className="bg-white p-3 rounded border border-gray-200 mb-2">
                    <p className="font-mono text-sm">
                      CLV = (Average Order Value) × (Purchase Frequency) × (Customer Lifespan)
                    </p>
                  </div>
                  <div className="text-xs space-y-1">
                    <p><span className="text-gray-500">Average Order Value =</span> Total Spent / Total Orders</p>
                    <p><span className="text-gray-500">Purchase Frequency =</span> Total Orders / Account Age (months)</p>
                    <p><span className="text-gray-500">Customer Lifespan =</span> 36 months (3 years projection)</p>
                  </div>
                  <p className="text-xs text-gray-400 mt-2">Time Complexity: O(n) | Space Complexity: O(1)</p>
                </div>

                {/* Algorithm 3: Monthly Average Spend */}
                <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
                  <h4 className="font-bold text-lg mb-2 text-indigo-600">3. Monthly Average Spend</h4>
                  <p className="text-gray-600 text-sm mb-3">
                    Calculates the average amount a customer spends per month.
                  </p>
                  <div className="bg-white p-3 rounded border border-gray-200 mb-2">
                    <p className="font-mono text-sm">
                      Monthly Average = Total Spent / Account Age (months)
                    </p>
                  </div>
                  <p className="text-xs text-gray-400">Time Complexity: O(1) | Space Complexity: O(1)</p>
                </div>

                {/* Algorithm 4: Projected Annual Value */}
                <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
                  <h4 className="font-bold text-lg mb-2 text-indigo-600">4. Projected Annual Value</h4>
                  <p className="text-gray-600 text-sm mb-3">
                    Projects how much a customer will spend in a year based on their monthly average.
                  </p>
                  <div className="bg-white p-3 rounded border border-gray-200 mb-2">
                    <p className="font-mono text-sm">
                      Annual Value = Monthly Average × 12
                    </p>
                  </div>
                  <p className="text-xs text-gray-400">Time Complexity: O(1) | Space Complexity: O(1)</p>
                </div>

                {/* Algorithm 5: Order Status Distribution */}
                <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
                  <h4 className="font-bold text-lg mb-2 text-indigo-600">5. Order Status Distribution</h4>
                  <p className="text-gray-600 text-sm mb-3">
                    Counts orders by their current status using frequency counting.
                  </p>
                  <div className="bg-white p-3 rounded border border-gray-200 mb-2">
                    <p className="font-mono text-sm">
                      frequency[status] = frequency[status] + 1
                    </p>
                  </div>
                  <p className="text-xs text-gray-400">Time Complexity: O(n) | Space Complexity: O(k) where k = number of statuses</p>
                </div>

                {/* Algorithm 6: Favorite Products */}
                <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
                  <h4 className="font-bold text-lg mb-2 text-indigo-600">6. Favorite Products Analysis</h4>
                  <p className="text-gray-600 text-sm mb-3">
                    Identifies most ordered products using counting and sorting algorithms.
                  </p>
                  <div className="bg-white p-3 rounded border border-gray-200 mb-2">
                    <p className="font-mono text-sm">
                      1. Count frequency of each product<br/>
                      2. Sort by frequency (descending)<br/>
                      3. Take top 5 results
                    </p>
                  </div>
                  <p className="text-xs text-gray-400">Time Complexity: O(n log n) due to sorting | Space Complexity: O(m) where m = unique products</p>
                </div>

                {/* Algorithm 7: Payment Method Distribution */}
                <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
                  <h4 className="font-bold text-lg mb-2 text-indigo-600">7. Payment Method Analysis</h4>
                  <p className="text-gray-600 text-sm mb-3">
                    Counts orders by payment type to understand payment preferences.
                  </p>
                  <div className="bg-white p-3 rounded border border-gray-200 mb-2">
                    <p className="font-mono text-sm">
                      paymentCounts[method] = paymentCounts[method] + 1
                    </p>
                  </div>
                  <p className="text-xs text-gray-400">Time Complexity: O(n) | Space Complexity: O(k) where k = number of payment methods</p>
                </div>

                {/* Algorithm 8: Average Order Gap */}
                <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
                  <h4 className="font-bold text-lg mb-2 text-indigo-600">8. Average Order Gap</h4>
                  <p className="text-gray-600 text-sm mb-3">
                    Calculates the average time between consecutive orders.
                  </p>
                  <div className="bg-white p-3 rounded border border-gray-200 mb-2">
                    <p className="font-mono text-sm">
                      Order Gap = (Last Order Date - First Order Date) / (Total Orders - 1)
                    </p>
                  </div>
                  <p className="text-xs text-gray-400">Time Complexity: O(1) | Space Complexity: O(1)</p>
                </div>
              </div>

              <div className="mt-8 p-5 bg-indigo-50 rounded-lg border border-indigo-200">
                <h4 className="font-bold text-lg mb-3 text-indigo-800">Algorithm Performance Summary</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-indigo-200">
                        <th className="text-left py-2 text-indigo-800">Algorithm</th>
                        <th className="text-left py-2 text-indigo-800">Time Complexity</th>
                        <th className="text-left py-2 text-indigo-800">Space Complexity</th>
                        <th className="text-left py-2 text-indigo-800">Use Case</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-indigo-100">
                        <td className="py-2">Churn Risk</td>
                        <td>O(1)</td>
                        <td>O(1)</td>
                        <td>Customer Retention</td>
                      </tr>
                      <tr className="border-b border-indigo-100">
                        <td className="py-2">CLV</td>
                        <td>O(n)</td>
                        <td>O(1)</td>
                        <td>Customer Valuation</td>
                      </tr>
                      <tr className="border-b border-indigo-100">
                        <td className="py-2">Monthly Average</td>
                        <td>O(1)</td>
                        <td>O(1)</td>
                        <td>Spending Analysis</td>
                      </tr>
                      <tr className="border-b border-indigo-100">
                        <td className="py-2">Projected Annual</td>
                        <td>O(1)</td>
                        <td>O(1)</td>
                        <td>Revenue Forecasting</td>
                      </tr>
                      <tr className="border-b border-indigo-100">
                        <td className="py-2">Status Distribution</td>
                        <td>O(n)</td>
                        <td>O(k)</td>
                        <td>Order Analysis</td>
                      </tr>
                      <tr className="border-b border-indigo-100">
                        <td className="py-2">Favorite Products</td>
                        <td>O(n log n)</td>
                        <td>O(m)</td>
                        <td>Product Recommendations</td>
                      </tr>
                      <tr>
                        <td className="py-2">Average Order Gap</td>
                        <td>O(1)</td>
                        <td>O(1)</td>
                        <td>Purchase Frequency</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <h4 className="font-medium text-yellow-800 mb-2">📊 Why These Algorithms Matter</h4>
                <p className="text-sm text-yellow-700">
                  These algorithms help businesses understand customer behavior, predict future value, 
                  identify at-risk customers, and make data-driven decisions about marketing and retention strategies.
                  The combination of O(1), O(n), and O(n log n) algorithms provides a comprehensive view while 
                  maintaining computational efficiency.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDetails;