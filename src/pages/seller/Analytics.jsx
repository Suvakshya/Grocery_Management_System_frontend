// import { useContext, useEffect, useState } from "react";
// import { AppContext } from "../../context/AppContext";
// import toast from "react-hot-toast";

// // Chart Components (using Recharts - install: npm install recharts)
// import {
//   LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
//   XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
//   AreaChart, Area, ScatterChart, Scatter, ComposedChart
// } from 'recharts';

// const Analytics = () => {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [timeRange, setTimeRange] = useState('30days');
//   const [activeTab, setActiveTab] = useState('overview');
//   const { axios } = useContext(AppContext);

//   const COLORS = ['#6366f1', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#ec4899'];

//   useEffect(() => {
//     fetchAnalytics();
//   }, [timeRange]);

//   const fetchAnalytics = async () => {
//     try {
//       setLoading(true);
//       const { data } = await axios.get(`/api/analytics/dashboard?timeRange=${timeRange}`);
//       if (data.success) {
//         setData(data.data);
//       } else {
//         toast.error(data.message);
//       }
//     } catch (error) {
//       console.error("Error fetching analytics:", error);
//       toast.error("Failed to load analytics");
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-500 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Calculating advanced analytics...</p>
//           <p className="text-sm text-gray-400">Running statistical algorithms</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="p-6 max-w-7xl mx-auto">
//       {/* Header */}
//       <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
//         <div>
//           <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
//             Analytics
//           </h1>
//           {/* <p className="text-gray-500 mt-1">
//             Powered by Statistical Algorithms & Machine Learning Techniques
//           </p> */}
//         </div>
        
//         <div className="mt-4 md:mt-0 flex gap-2">
//           <select
//             value={timeRange}
//             onChange={(e) => setTimeRange(e.target.value)}
//             className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
//           >
//             <option value="7days">Last 7 Days</option>
//             <option value="30days">Last 30 Days</option>
//             <option value="90days">Last 90 Days</option>
//             <option value="year">Last Year</option>
//           </select>
          
//           <button
//             onClick={fetchAnalytics}
//             className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition flex items-center gap-2"
//           >
//             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
//             </svg>
//             Refresh
//           </button>
//         </div>
//       </div>

//       {/* Tabs */}
//       <div className="flex border-b border-gray-200 mb-6 overflow-x-auto">
//         {['overview', 'timeSeries', 'statistics', 'forecast', 'algorithms'].map(tab => (
//           <button
//             key={tab}
//             onClick={() => setActiveTab(tab)}
//             className={`px-6 py-3 font-medium text-sm capitalize transition ${
//               activeTab === tab
//                 ? 'text-indigo-600 border-b-2 border-indigo-600'
//                 : 'text-gray-500 hover:text-gray-700'
//             }`}
//           >
//             {tab.replace(/([A-Z])/g, ' $1').trim()}
//           </button>
//         ))}
//       </div>

//       {/* Overview Tab */}
//       {activeTab === 'overview' && data && (
//         <div className="space-y-6">
//           {/* KPI Cards */}
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
//             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//               <p className="text-sm text-gray-500">Total Revenue</p>
//               <p className="text-2xl font-bold">${data.financials.totalRevenue.toFixed(2)}</p>
//               <p className={`text-sm ${data.financials.revenueGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
//                 {data.financials.revenueGrowth >= 0 ? '↑' : '↓'} {Math.abs(data.financials.revenueGrowth).toFixed(1)}%
//               </p>
//             </div>
            
//             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//               <p className="text-sm text-gray-500">Gross Profit</p>
//               <p className="text-2xl font-bold">${data.financials.grossProfit.toFixed(2)}</p>
//               <p className="text-sm text-gray-500">Margin: {data.financials.profitMargin.toFixed(1)}%</p>
//             </div>
            
//             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//               <p className="text-sm text-gray-500">Avg Order Value</p>
//               <p className="text-2xl font-bold">${data.customerMetrics.avgOrderValue.toFixed(2)}</p>
//               <p className="text-sm text-gray-500">{data.orderMetrics.totalOrders} orders</p>
//             </div>
            
//             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//               <p className="text-sm text-gray-500">Customer LTV</p>
//               <p className="text-2xl font-bold">${data.customerMetrics.avgCLV.toFixed(2)}</p>
//               <p className="text-sm text-gray-500">{data.customerMetrics.totalCustomers} customers</p>
//             </div>
//           </div>

//           {/* Charts Row 1 */}
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//             {/* Revenue Trend */}
//             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//               <h3 className="font-semibold mb-4">Revenue Trend with Moving Average</h3>
//               <ResponsiveContainer width="100%" height={300}>
//                 <ComposedChart data={data.dailyRevenue}>
//                   <CartesianGrid strokeDasharray="3 3" />
//                   <XAxis dataKey="date" tickFormatter={(date) => new Date(date).toLocaleDateString()} />
//                   <YAxis />
//                   <Tooltip />
//                   <Legend />
//                   <Bar dataKey="value" fill="#6366f1" name="Daily Revenue" />
//                   <Line dataKey="value" data={data.movingAverage7} stroke="#f59e0b" name="7-Day MA" />
//                   <Line dataKey="value" data={data.movingAverage30} stroke="#10b981" name="30-Day MA" />
//                 </ComposedChart>
//               </ResponsiveContainer>
//             </div>

//             {/* Order Status Distribution */}
//             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//               <h3 className="font-semibold mb-4">Order Status Distribution</h3>
//               <ResponsiveContainer width="100%" height={300}>
//                 <PieChart>
//                   <Pie
//                     data={Object.entries(data.orderMetrics.statusCounts).map(([name, value]) => ({ name, value }))}
//                     cx="50%"
//                     cy="50%"
//                     labelLine={false}
//                     label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
//                     outerRadius={80}
//                     fill="#8884d8"
//                     dataKey="value"
//                   >
//                     {Object.entries(data.orderMetrics.statusCounts).map((entry, index) => (
//                       <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                     ))}
//                   </Pie>
//                   <Tooltip />
//                 </PieChart>
//               </ResponsiveContainer>
//             </div>
//           </div>

//           {/* Charts Row 2 */}
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//             {/* Payment Methods */}
//             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//               <h3 className="font-semibold mb-4">Payment Methods</h3>
//               <ResponsiveContainer width="100%" height={300}>
//                 <BarChart data={Object.entries(data.orderMetrics.paymentMethodCounts).map(([name, value]) => ({ name, value }))}>
//                   <CartesianGrid strokeDasharray="3 3" />
//                   <XAxis dataKey="name" />
//                   <YAxis />
//                   <Tooltip />
//                   <Bar dataKey="value" fill="#6366f1" />
//                 </BarChart>
//               </ResponsiveContainer>
//             </div>

//             {/* Top Products */}
//             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//               <h3 className="font-semibold mb-4">Top Products by Revenue</h3>
//               <ResponsiveContainer width="100%" height={300}>
//                 <BarChart data={data.topProducts} layout="vertical">
//                   <CartesianGrid strokeDasharray="3 3" />
//                   <XAxis type="number" />
//                   <YAxis dataKey="name" type="category" width={100} />
//                   <Tooltip />
//                   <Bar dataKey="revenue" fill="#f59e0b" />
//                 </BarChart>
//               </ResponsiveContainer>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Time Series Analysis Tab */}
//       {activeTab === 'timeSeries' && data && (
//         <div className="space-y-6">
//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//             <h3 className="font-semibold mb-4">Time Series Decomposition</h3>
//             <p className="text-sm text-gray-500 mb-4">
//               Algorithm: Additive Decomposition (Y = Trend + Seasonal + Residual)
//             </p>
            
//             <div className="grid grid-cols-1 gap-4">
//               {/* Original vs Smoothed */}
//               <ResponsiveContainer width="100%" height={250}>
//                 <ComposedChart>
//                   <CartesianGrid strokeDasharray="3 3" />
//                   <XAxis dataKey="date" />
//                   <YAxis />
//                   <Tooltip />
//                   <Legend />
//                   <Line data={data.dailyRevenue} dataKey="value" stroke="#6366f1" name="Original" dot={false} />
//                   <Line data={data.exponentialSmooth} dataKey="value" stroke="#f59e0b" name="Exponential Smoothing (α=0.3)" dot={false} />
//                 </ComposedChart>
//               </ResponsiveContainer>

//               {/* Seasonal Component */}
//               <ResponsiveContainer width="100%" height={200}>
//                 <AreaChart data={data.seasonal.seasonal}>
//                   <CartesianGrid strokeDasharray="3 3" />
//                   <XAxis dataKey="date" />
//                   <YAxis />
//                   <Tooltip />
//                   <Area dataKey="value" fill="#10b981" stroke="#059669" name="Seasonal Component" />
//                 </AreaChart>
//               </ResponsiveContainer>

//               {/* Residual Component */}
//               <ResponsiveContainer width="100%" height={200}>
//                 <ScatterChart>
//                   <CartesianGrid strokeDasharray="3 3" />
//                   <XAxis dataKey="date" />
//                   <YAxis />
//                   <Tooltip />
//                   <Scatter data={data.seasonal.residual} fill="#ef4444" name="Residuals" />
//                 </ScatterChart>
//               </ResponsiveContainer>
//             </div>
//           </div>

//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//             <h3 className="font-semibold mb-4">Linear Regression Analysis</h3>
//             <p className="text-sm text-gray-500 mb-2">
//               Equation: y = {data.regression.slope.toFixed(4)}x + {data.regression.intercept.toFixed(4)}
//             </p>
//             <p className="text-sm text-gray-500 mb-4">
//               R² = {data.regression.rSquared.toFixed(4)} (Coefficient of Determination)
//             </p>
            
//             <ResponsiveContainer width="100%" height={300}>
//               <ScatterChart>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="date" />
//                 <YAxis />
//                 <Tooltip />
//                 <Scatter data={data.dailyRevenue} fill="#6366f1" name="Actual" />
//                 <Line
//                   data={data.dailyRevenue.map((d, i) => ({
//                     date: d.date,
//                     value: data.regression.slope * (i + 1) + data.regression.intercept
//                   }))}
//                   stroke="#f59e0b"
//                   strokeWidth={2}
//                   name="Regression Line"
//                   dot={false}
//                 />
//               </ScatterChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       )}

//       {/* Statistical Analysis Tab */}
//       {activeTab === 'statistics' && data && data.statistics && (
//         <div className="space-y-6">
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             {/* Central Tendency */}
//             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//               <h3 className="font-semibold mb-4 text-indigo-600">Central Tendency</h3>
//               <div className="space-y-2">
//                 <div className="flex justify-between">
//                   <span className="text-gray-500">Mean (μ)</span>
//                   <span className="font-medium">${data.statistics.mean.toFixed(2)}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-gray-500">Median (Q2)</span>
//                   <span className="font-medium">${data.statistics.median.toFixed(2)}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-gray-500">Mode</span>
//                   <span className="font-medium">${data.statistics.mode.toFixed(2)}</span>
//                 </div>
//               </div>
//             </div>

//             {/* Dispersion */}
//             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//               <h3 className="font-semibold mb-4 text-green-600">Dispersion</h3>
//               <div className="space-y-2">
//                 <div className="flex justify-between">
//                   <span className="text-gray-500">Variance (σ²)</span>
//                   <span className="font-medium">{data.statistics.variance.toFixed(2)}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-gray-500">Std Dev (σ)</span>
//                   <span className="font-medium">${data.statistics.stdDeviation.toFixed(2)}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-gray-500">Range</span>
//                   <span className="font-medium">${data.statistics.range.toFixed(2)}</span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-gray-500">IQR</span>
//                   <span className="font-medium">${data.statistics.iqr.toFixed(2)}</span>
//                 </div>
//               </div>
//             </div>

//             {/* Shape */}
//             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//               <h3 className="font-semibold mb-4 text-purple-600">Distribution Shape</h3>
//               <div className="space-y-2">
//                 <div className="flex justify-between">
//                   <span className="text-gray-500">Skewness</span>
//                   <span className={`font-medium ${
//                     data.statistics.skewness > 0 ? 'text-orange-600' : 
//                     data.statistics.skewness < 0 ? 'text-blue-600' : 'text-gray-600'
//                   }`}>
//                     {data.statistics.skewness.toFixed(3)}
//                     {data.statistics.skewness > 0 ? ' (Right)' : data.statistics.skewness < 0 ? ' (Left)' : ' (Symmetric)'}
//                   </span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-gray-500">Kurtosis</span>
//                   <span className={`font-medium ${
//                     data.statistics.kurtosis > 0 ? 'text-red-600' : 
//                     data.statistics.kurtosis < 0 ? 'text-green-600' : 'text-gray-600'
//                   }`}>
//                     {data.statistics.kurtosis.toFixed(3)}
//                     {data.statistics.kurtosis > 0 ? ' (Leptokurtic)' : 
//                      data.statistics.kurtosis < 0 ? ' (Platykurtic)' : ' (Mesokurtic)'}
//                   </span>
//                 </div>
//                 <div className="flex justify-between">
//                   <span className="text-gray-500">CV</span>
//                   <span className="font-medium">{data.statistics.cv.toFixed(1)}%</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Box Plot Representation */}
//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//             <h3 className="font-semibold mb-4">Five-Number Summary (Box Plot)</h3>
//             <div className="relative h-32 bg-gray-50 rounded-lg">
//               <div className="absolute inset-0 flex items-center justify-around px-10">
//                 <div className="text-center">
//                   <div className="w-0.5 h-20 bg-gray-300 mx-auto mb-2"></div>
//                   <span className="text-sm">Min</span>
//                   <p className="font-bold">${data.statistics.min.toFixed(2)}</p>
//                 </div>
//                 <div className="text-center">
//                   <div className="w-0.5 h-20 bg-blue-500 mx-auto mb-2"></div>
//                   <span className="text-sm">Q1</span>
//                   <p className="font-bold">${data.statistics.q1.toFixed(2)}</p>
//                 </div>
//                 <div className="text-center">
//                   <div className="w-0.5 h-20 bg-green-500 mx-auto mb-2"></div>
//                   <span className="text-sm">Median</span>
//                   <p className="font-bold">${data.statistics.median.toFixed(2)}</p>
//                 </div>
//                 <div className="text-center">
//                   <div className="w-0.5 h-20 bg-yellow-500 mx-auto mb-2"></div>
//                   <span className="text-sm">Q3</span>
//                   <p className="font-bold">${data.statistics.q3.toFixed(2)}</p>
//                 </div>
//                 <div className="text-center">
//                   <div className="w-0.5 h-20 bg-red-500 mx-auto mb-2"></div>
//                   <span className="text-sm">Max</span>
//                   <p className="font-bold">${data.statistics.max.toFixed(2)}</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Forecasting Tab */}
//       {activeTab === 'forecast' && data && (
//         <div className="space-y-6">
//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//             <h3 className="font-semibold mb-4">30-Day Revenue Forecast</h3>
//             <p className="text-sm text-gray-500 mb-4">
//               Using Linear Regression with Exponential Smoothing
//             </p>
            
//             <ResponsiveContainer width="100%" height={400}>
//               <ComposedChart data={data.forecast}>
//                 <CartesianGrid strokeDasharray="3 3" />
//                 <XAxis dataKey="day" label={{ value: 'Days Ahead', position: 'insideBottom', offset: -5 }} />
//                 <YAxis label={{ value: 'Predicted Revenue ($)', angle: -90, position: 'insideLeft' }} />
//                 <Tooltip />
//                 <Legend />
//                 <Area dataKey="value" fill="#6366f1" stroke="#4f46e5" name="Forecast" />
//                 <Line
//                   data={[
//                     { day: 1, value: data.dailyRevenue[data.dailyRevenue.length - 1]?.value || 0 },
//                     ...data.forecast
//                   ]}
//                   stroke="#f59e0b"
//                   strokeWidth={2}
//                   name="Historical End"
//                   dot={false}
//                 />
//               </ComposedChart>
//             </ResponsiveContainer>

//             <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
//               <div className="p-4 bg-indigo-50 rounded-lg">
//                 <p className="text-sm text-indigo-600">Day 7 Forecast</p>
//                 <p className="text-xl font-bold">${data.forecast[6]?.value.toFixed(2) || 'N/A'}</p>
//               </div>
//               <div className="p-4 bg-indigo-50 rounded-lg">
//                 <p className="text-sm text-indigo-600">Day 14 Forecast</p>
//                 <p className="text-xl font-bold">${data.forecast[13]?.value.toFixed(2) || 'N/A'}</p>
//               </div>
//               <div className="p-4 bg-indigo-50 rounded-lg">
//                 <p className="text-sm text-indigo-600">Day 21 Forecast</p>
//                 <p className="text-xl font-bold">${data.forecast[20]?.value.toFixed(2) || 'N/A'}</p>
//               </div>
//               <div className="p-4 bg-indigo-50 rounded-lg">
//                 <p className="text-sm text-indigo-600">Day 30 Forecast</p>
//                 <p className="text-xl font-bold">${data.forecast[29]?.value.toFixed(2) || 'N/A'}</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Algorithms Explanation Tab */}
//       {activeTab === 'algorithms' && data && (
//         <div className="space-y-6">
//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//             <h3 className="text-xl font-bold mb-6">Mathematical Algorithms Used</h3>
            
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               {Object.entries(data.algorithms).map(([key, algo]) => (
//                 <div key={key} className="p-5 bg-gray-50 rounded-lg border border-gray-200">
//                   <h4 className="font-bold text-lg capitalize mb-2 text-indigo-600">
//                     {key.replace(/([A-Z])/g, ' $1').trim()}
//                   </h4>
//                   <p className="text-gray-600 text-sm mb-3">{algo.description}</p>
//                   <div className="bg-white p-3 rounded border border-gray-200 mb-2">
//                     <p className="font-mono text-sm">{algo.formula || algo.formulas?.mean || 'See formula above'}</p>
//                   </div>
//                   <p className="text-xs text-gray-400">Complexity: {algo.complexity}</p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
//             <h3 className="font-semibold mb-4">Algorithm Performance Metrics</h3>
//             <div className="overflow-x-auto">
//               <table className="w-full text-sm">
//                 <thead>
//                   <tr className="border-b">
//                     <th className="text-left py-2">Algorithm</th>
//                     <th className="text-left py-2">Time Complexity</th>
//                     <th className="text-left py-2">Space Complexity</th>
//                     <th className="text-left py-2">Use Case</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   <tr className="border-b">
//                     <td className="py-2">Moving Average</td>
//                     <td>O(n)</td>
//                     <td>O(n)</td>
//                     <td>Trend Smoothing</td>
//                   </tr>
//                   <tr className="border-b">
//                     <td className="py-2">Exponential Smoothing</td>
//                     <td>O(n)</td>
//                     <td>O(n)</td>
//                     <td>Short-term Forecasting</td>
//                   </tr>
//                   <tr className="border-b">
//                     <td className="py-2">Linear Regression</td>
//                     <td>O(n)</td>
//                     <td>O(1)</td>
//                     <td>Trend Analysis</td>
//                   </tr>
//                   <tr className="border-b">
//                     <td className="py-2">Seasonal Decomposition</td>
//                     <td>O(n)</td>
//                     <td>O(n)</td>
//                     <td>Pattern Detection</td>
//                   </tr>
//                   <tr className="border-b">
//                     <td className="py-2">Statistical Measures</td>
//                     <td>O(n log n)</td>
//                     <td>O(n)</td>
//                     <td>Data Distribution</td>
//                   </tr>
//                   <tr>
//                     <td className="py-2">CAGR</td>
//                     <td>O(1)</td>
//                     <td>O(1)</td>
//                     <td>Growth Rate</td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Analytics;



import { useContext, useEffect, useState } from "react";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

// Chart Components (using Recharts - install: npm install recharts)
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area, ScatterChart, Scatter, ComposedChart
} from 'recharts';

const Analytics = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('30days');
  const [activeTab, setActiveTab] = useState('overview');
  const { axios } = useContext(AppContext);

  const COLORS = ['#6366f1', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#ec4899'];

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`/api/analytics/dashboard?timeRange=${timeRange}`);
      if (data.success) {
        setData(data.data);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Error fetching analytics:", error);
      toast.error("Failed to load analytics");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Calculating advanced analytics...</p>
          <p className="text-sm text-gray-400">Running statistical algorithms</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 w-full max-w-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 w-full">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Advanced Analytics Dashboard
          </h1>
          <p className="text-gray-500 mt-1">
            Powered by Statistical Algorithms & Machine Learning Techniques
          </p>
        </div>
        
        <div className="mt-4 md:mt-0 flex gap-2">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="7days">Last 7 Days</option>
            <option value="30days">Last 30 Days</option>
            <option value="90days">Last 90 Days</option>
            <option value="year">Last Year</option>
          </select>
          
          <button
            onClick={fetchAnalytics}
            className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh
          </button>
        </div>
      </div>

      {/* Full Width Tabs */}
      <div className="w-full bg-white border-b border-gray-200 mb-8">
        <div className="flex">
          {['overview', 'timeSeries', 'statistics', 'forecast', 'algorithms'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-4 px-6 font-medium text-sm capitalize transition text-center ${
                activeTab === tab
                  ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              {tab === 'timeSeries' ? 'Time Series' : 
               tab === 'algorithms' ? 'Algorithms' : 
               tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Content Area - Full Width */}
      <div className="w-full">
        {/* Overview Tab */}
        {activeTab === 'overview' && data && (
          <div className="space-y-6 w-full">
            {/* KPI Cards - Full Width Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p className="text-sm text-gray-500">Total Revenue</p>
                <p className="text-2xl font-bold">${data.financials.totalRevenue.toFixed(2)}</p>
                <p className={`text-sm ${data.financials.revenueGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {data.financials.revenueGrowth >= 0 ? '↑' : '↓'} {Math.abs(data.financials.revenueGrowth).toFixed(1)}%
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p className="text-sm text-gray-500">Gross Profit</p>
                <p className="text-2xl font-bold">${data.financials.grossProfit.toFixed(2)}</p>
                <p className="text-sm text-gray-500">Margin: {data.financials.profitMargin.toFixed(1)}%</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p className="text-sm text-gray-500">Avg Order Value</p>
                <p className="text-2xl font-bold">${data.customerMetrics.avgOrderValue.toFixed(2)}</p>
                <p className="text-sm text-gray-500">{data.orderMetrics.totalOrders} orders</p>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <p className="text-sm text-gray-500">Customer LTV</p>
                <p className="text-2xl font-bold">${data.customerMetrics.avgCLV.toFixed(2)}</p>
                <p className="text-sm text-gray-500">{data.customerMetrics.totalCustomers} customers</p>
              </div>
            </div>

            {/* Charts Row 1 - Full Width */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
              {/* Revenue Trend */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full">
                <h3 className="font-semibold mb-4">Revenue Trend with Moving Average</h3>
                <div className="w-full h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={data.dailyRevenue}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" tickFormatter={(date) => new Date(date).toLocaleDateString()} />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value" fill="#6366f1" name="Daily Revenue" />
                      <Line dataKey="value" data={data.movingAverage7} stroke="#f59e0b" name="7-Day MA" />
                      <Line dataKey="value" data={data.movingAverage30} stroke="#10b981" name="30-Day MA" />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Order Status Distribution */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full">
                <h3 className="font-semibold mb-4">Order Status Distribution</h3>
                <div className="w-full h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={Object.entries(data.orderMetrics.statusCounts).map(([name, value]) => ({ name, value }))}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {Object.entries(data.orderMetrics.statusCounts).map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Charts Row 2 - Full Width */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
              {/* Payment Methods */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full">
                <h3 className="font-semibold mb-4">Payment Methods</h3>
                <div className="w-full h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={Object.entries(data.orderMetrics.paymentMethodCounts).map(([name, value]) => ({ name, value }))}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="value" fill="#6366f1" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Top Products */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full">
                <h3 className="font-semibold mb-4">Top Products by Revenue</h3>
                <div className="w-full h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.topProducts} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="name" type="category" width={120} />
                      <Tooltip />
                      <Bar dataKey="revenue" fill="#f59e0b" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Time Series Analysis Tab */}
        {activeTab === 'timeSeries' && data && (
          <div className="space-y-6 w-full">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full">
              <h3 className="font-semibold mb-4">Time Series Decomposition</h3>
              <p className="text-sm text-gray-500 mb-4">
                Algorithm: Additive Decomposition (Y = Trend + Seasonal + Residual)
              </p>
              
              <div className="space-y-6 w-full">
                {/* Original vs Smoothed */}
                <div className="w-full h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line data={data.dailyRevenue} dataKey="value" stroke="#6366f1" name="Original" dot={false} />
                      <Line data={data.exponentialSmooth} dataKey="value" stroke="#f59e0b" name="Exponential Smoothing (α=0.3)" dot={false} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>

                {/* Seasonal Component */}
                <div className="w-full h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data.seasonal.seasonal}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Area dataKey="value" fill="#10b981" stroke="#059669" name="Seasonal Component" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                {/* Residual Component */}
                <div className="w-full h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Scatter data={data.seasonal.residual} fill="#ef4444" name="Residuals" />
                    </ScatterChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full">
              <h3 className="font-semibold mb-4">Linear Regression Analysis</h3>
              <p className="text-sm text-gray-500 mb-2">
                Equation: y = {data.regression.slope.toFixed(4)}x + {data.regression.intercept.toFixed(4)}
              </p>
              <p className="text-sm text-gray-500 mb-4">
                R² = {data.regression.rSquared.toFixed(4)} (Coefficient of Determination)
              </p>
              
              <div className="w-full h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Scatter data={data.dailyRevenue} fill="#6366f1" name="Actual" />
                    <Line
                      data={data.dailyRevenue.map((d, i) => ({
                        date: d.date,
                        value: data.regression.slope * (i + 1) + data.regression.intercept
                      }))}
                      stroke="#f59e0b"
                      strokeWidth={2}
                      name="Regression Line"
                      dot={false}
                    />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Statistical Analysis Tab */}
        {activeTab === 'statistics' && data && data.statistics && (
          <div className="space-y-6 w-full">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
              {/* Central Tendency */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-semibold mb-4 text-indigo-600">Central Tendency</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Mean (μ)</span>
                    <span className="font-medium">${data.statistics.mean.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Median (Q2)</span>
                    <span className="font-medium">${data.statistics.median.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Mode</span>
                    <span className="font-medium">${data.statistics.mode.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Dispersion */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-semibold mb-4 text-green-600">Dispersion</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Variance (σ²)</span>
                    <span className="font-medium">{data.statistics.variance.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Std Dev (σ)</span>
                    <span className="font-medium">${data.statistics.stdDeviation.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Range</span>
                    <span className="font-medium">${data.statistics.range.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">IQR</span>
                    <span className="font-medium">${data.statistics.iqr.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Shape */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-semibold mb-4 text-purple-600">Distribution Shape</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Skewness</span>
                    <span className={`font-medium ${
                      data.statistics.skewness > 0 ? 'text-orange-600' : 
                      data.statistics.skewness < 0 ? 'text-blue-600' : 'text-gray-600'
                    }`}>
                      {data.statistics.skewness.toFixed(3)}
                      {data.statistics.skewness > 0 ? ' (Right)' : data.statistics.skewness < 0 ? ' (Left)' : ' (Symmetric)'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Kurtosis</span>
                    <span className={`font-medium ${
                      data.statistics.kurtosis > 0 ? 'text-red-600' : 
                      data.statistics.kurtosis < 0 ? 'text-green-600' : 'text-gray-600'
                    }`}>
                      {data.statistics.kurtosis.toFixed(3)}
                      {data.statistics.kurtosis > 0 ? ' (Leptokurtic)' : 
                       data.statistics.kurtosis < 0 ? ' (Platykurtic)' : ' (Mesokurtic)'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">CV</span>
                    <span className="font-medium">{data.statistics.cv.toFixed(1)}%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Box Plot Representation */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full">
              <h3 className="font-semibold mb-4">Five-Number Summary (Box Plot)</h3>
              <div className="relative h-40 bg-gray-50 rounded-lg w-full">
                <div className="absolute inset-0 flex items-center justify-around px-10">
                  <div className="text-center">
                    <div className="w-0.5 h-24 bg-gray-300 mx-auto mb-2"></div>
                    <span className="text-sm">Min</span>
                    <p className="font-bold">${data.statistics.min.toFixed(2)}</p>
                  </div>
                  <div className="text-center">
                    <div className="w-0.5 h-24 bg-blue-500 mx-auto mb-2"></div>
                    <span className="text-sm">Q1</span>
                    <p className="font-bold">${data.statistics.q1.toFixed(2)}</p>
                  </div>
                  <div className="text-center">
                    <div className="w-0.5 h-24 bg-green-500 mx-auto mb-2"></div>
                    <span className="text-sm">Median</span>
                    <p className="font-bold">${data.statistics.median.toFixed(2)}</p>
                  </div>
                  <div className="text-center">
                    <div className="w-0.5 h-24 bg-yellow-500 mx-auto mb-2"></div>
                    <span className="text-sm">Q3</span>
                    <p className="font-bold">${data.statistics.q3.toFixed(2)}</p>
                  </div>
                  <div className="text-center">
                    <div className="w-0.5 h-24 bg-red-500 mx-auto mb-2"></div>
                    <span className="text-sm">Max</span>
                    <p className="font-bold">${data.statistics.max.toFixed(2)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Forecasting Tab */}
        {activeTab === 'forecast' && data && (
          <div className="space-y-6 w-full">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full">
              <h3 className="font-semibold mb-4">30-Day Revenue Forecast</h3>
              <p className="text-sm text-gray-500 mb-4">
                Using Linear Regression with Exponential Smoothing
              </p>
              
              <div className="w-full h-[450px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={data.forecast}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="day" label={{ value: 'Days Ahead', position: 'insideBottom', offset: -5 }} />
                    <YAxis label={{ value: 'Predicted Revenue ($)', angle: -90, position: 'insideLeft' }} />
                    <Tooltip />
                    <Legend />
                    <Area dataKey="value" fill="#6366f1" stroke="#4f46e5" name="Forecast" />
                    <Line
                      data={[
                        { day: 1, value: data.dailyRevenue[data.dailyRevenue.length - 1]?.value || 0 },
                        ...data.forecast
                      ]}
                      stroke="#f59e0b"
                      strokeWidth={2}
                      name="Historical End"
                      dot={false}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>

              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                <div className="p-4 bg-indigo-50 rounded-lg">
                  <p className="text-sm text-indigo-600">Day 7 Forecast</p>
                  <p className="text-xl font-bold">${data.forecast[6]?.value.toFixed(2) || 'N/A'}</p>
                </div>
                <div className="p-4 bg-indigo-50 rounded-lg">
                  <p className="text-sm text-indigo-600">Day 14 Forecast</p>
                  <p className="text-xl font-bold">${data.forecast[13]?.value.toFixed(2) || 'N/A'}</p>
                </div>
                <div className="p-4 bg-indigo-50 rounded-lg">
                  <p className="text-sm text-indigo-600">Day 21 Forecast</p>
                  <p className="text-xl font-bold">${data.forecast[20]?.value.toFixed(2) || 'N/A'}</p>
                </div>
                <div className="p-4 bg-indigo-50 rounded-lg">
                  <p className="text-sm text-indigo-600">Day 30 Forecast</p>
                  <p className="text-xl font-bold">${data.forecast[29]?.value.toFixed(2) || 'N/A'}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Algorithms Explanation Tab */}
        {activeTab === 'algorithms' && data && (
          <div className="space-y-6 w-full">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full">
              <h3 className="text-xl font-bold mb-6">Mathematical Algorithms Used</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
                {Object.entries(data.algorithms).map(([key, algo]) => (
                  <div key={key} className="p-5 bg-gray-50 rounded-lg border border-gray-200">
                    <h4 className="font-bold text-lg capitalize mb-2 text-indigo-600">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </h4>
                    <p className="text-gray-600 text-sm mb-3">{algo.description}</p>
                    <div className="bg-white p-3 rounded border border-gray-200 mb-2">
                      <p className="font-mono text-sm">{algo.formula || algo.formulas?.mean || 'See formula above'}</p>
                    </div>
                    <p className="text-xs text-gray-400">Complexity: {algo.complexity}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 w-full">
              <h3 className="font-semibold mb-4">Algorithm Performance Metrics</h3>
              <div className="overflow-x-auto w-full">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Algorithm</th>
                      <th className="text-left py-2">Time Complexity</th>
                      <th className="text-left py-2">Space Complexity</th>
                      <th className="text-left py-2">Use Case</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="py-2">Moving Average</td>
                      <td>O(n)</td>
                      <td>O(n)</td>
                      <td>Trend Smoothing</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">Exponential Smoothing</td>
                      <td>O(n)</td>
                      <td>O(n)</td>
                      <td>Short-term Forecasting</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">Linear Regression</td>
                      <td>O(n)</td>
                      <td>O(1)</td>
                      <td>Trend Analysis</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">Seasonal Decomposition</td>
                      <td>O(n)</td>
                      <td>O(n)</td>
                      <td>Pattern Detection</td>
                    </tr>
                    <tr className="border-b">
                      <td className="py-2">Statistical Measures</td>
                      <td>O(n log n)</td>
                      <td>O(n)</td>
                      <td>Data Distribution</td>
                    </tr>
                    <tr>
                      <td className="py-2">CAGR</td>
                      <td>O(1)</td>
                      <td>O(1)</td>
                      <td>Growth Rate</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Analytics;