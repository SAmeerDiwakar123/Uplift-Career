import Navbar from '@/components/shared/Navbar';
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ADMIN_API_END_POINT, USER_API_END_POINT } from '@/utils/constant';

const AdminRevenue = () => {
  const [revenue, setRevenue] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRevenue = async () => {
      try {
        const res = await axios.get(`${ADMIN_API_END_POINT}/revenue`, {
          withCredentials: true,
        });
        if (res.data.success) {
          setRevenue(res.data.revenue);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchRevenue();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <p className="p-8">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        <h1 className="text-2xl font-bold text-gray-800 mb-6">Revenue</h1>

        {/* Stats cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-sm font-medium text-gray-500">Total Revenue</h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">
              ₹{revenue?.totalRevenue || 0}
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-sm font-medium text-gray-500">Platform Share (40%)</h3>
            <p className="text-3xl font-bold text-green-600 mt-2">
              ₹{revenue?.platformRevenue || 0}
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-sm font-medium text-gray-500">Teacher Share (60%)</h3>
            <p className="text-3xl font-bold text-blue-600 mt-2">
              ₹{revenue?.teacherRevenue || 0}
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <h3 className="text-sm font-medium text-gray-500">Total Orders</h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">
              {revenue?.totalOrders || 0}
            </p>
          </div>
        </div>

        {/* Orders table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-100 text-sm text-gray-600">
              <tr>
                <th className="p-3">Student</th>
                <th className="p-3">Email</th>
                <th className="p-3">Course</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {revenue?.orders?.length === 0 ? (
                <tr>
                  <td className="p-3" colSpan="5">Abhi koi order nahi hai</td>
                </tr>
              ) : (
                revenue?.orders?.map((o) => (
                  <tr key={o._id} className="border-t">
                    <td className="p-3">{o.user?.fullname}</td>
                    <td className="p-3">{o.user?.email}</td>
                    <td className="p-3">{o.course?.title}</td>
                    <td className="p-3">₹{o.amount}</td>
                    <td className="p-3">{o.createdAt.split("T")[0]}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default AdminRevenue;