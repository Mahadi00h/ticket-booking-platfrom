const VendorDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Vendor Dashboard
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-lg font-semibold text-gray-700">Total Buses</h2>
            <p className="text-3xl font-bold text-blue-600 mt-2">12</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-lg font-semibold text-gray-700">Active Bookings</h2>
            <p className="text-3xl font-bold text-green-600 mt-2">48</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-lg font-semibold text-gray-700">Revenue</h2>
            <p className="text-3xl font-bold text-purple-600 mt-2">$5,240</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;