import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { adminAPI } from '@/lib/adminAPI';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DollarSign, ShoppingCart, TrendingUp, CreditCard } from 'lucide-react';

export default function Reports() {
  const { data: dashboardData, isLoading: dashboardLoading } = useQuery({
    queryKey: ['dashboardStats'],
    queryFn: adminAPI.getDashboardStats,
  });

  const { data: paymentStats, isLoading: paymentLoading } = useQuery({
    queryKey: ['paymentStats'],
    queryFn: adminAPI.getPaymentStats,
  });

  const statusSummary = dashboardData?.ordersByStatus || [];
  const totalOrders = dashboardData?.totalOrders || 0;
  const totalRevenue = dashboardData?.totalRevenue || 0;

  const maxStatusCount = statusSummary.length ? Math.max(...statusSummary.map((item) => item.count)) : 1;

  return (
    <div className="space-y-6 pb-10">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">Insights</p>
        <h1 className="text-3xl font-black bg-gradient-to-r from-slate-800 via-violet-700 to-slate-800 bg-clip-text text-transparent">
          Reports & Analytics
        </h1>
      </div>

      {dashboardLoading || paymentLoading ? (
        <div className="rounded-2xl border border-violet-200 bg-violet-50 p-10 text-center text-sm font-semibold text-violet-700">
          Loading reports...
        </div>
      ) : (
        <>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <Card className="border-2 border-violet-100 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-gray-800 text-sm">
                  <DollarSign className="h-4 w-4 text-violet-600" />
                  Revenue
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-black text-violet-700">₹{Number(totalRevenue).toLocaleString()}</p>
                <p className="mt-2 text-xs text-gray-500">Lifetime sales</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-emerald-100 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-gray-800 text-sm">
                  <ShoppingCart className="h-4 w-4 text-emerald-600" />
                  Orders
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-black text-emerald-700">{totalOrders}</p>
                <p className="mt-2 text-xs text-gray-500">Total transactions</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-blue-100 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-gray-800 text-sm">
                  <TrendingUp className="h-4 w-4 text-blue-600" />
                  New Users
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-black text-blue-700">{dashboardData?.newUsers || 0}</p>
                <p className="mt-2 text-xs text-gray-500">Last 30 days</p>
              </CardContent>
            </Card>

            <Card className="border-2 border-amber-100 shadow-lg">
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-gray-800 text-sm">
                  <CreditCard className="h-4 w-4 text-amber-600" />
                  Payments
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-black text-amber-700">₹{Number(paymentStats?.totalPaid || 0).toLocaleString()}</p>
                <p className="mt-2 text-xs text-gray-500">Paid amount</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="border-2 border-violet-100 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-violet-50 to-indigo-50 border-b border-violet-100">
                <CardTitle className="text-gray-800">Order Status Distribution</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {statusSummary.map((item) => (
                  <div key={item._id}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className="font-semibold text-gray-700">{item._id || 'Unknown'}</span>
                      <span className="font-bold text-gray-900">{item.count}</span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-500"
                        style={{ width: `${(item.count / maxStatusCount) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-2 border-emerald-100 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-100">
                <CardTitle className="text-gray-800">Payment Summary</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {(paymentStats?.byStatus || []).map((entry) => (
                  <div key={entry._id} className="flex items-center justify-between rounded-xl border border-emerald-100 bg-emerald-50/40 px-3 py-2">
                    <div className="flex items-center gap-2">
                      <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">{entry._id}</Badge>
                      <span className="text-sm text-gray-600">Transactions</span>
                    </div>
                    <span className="font-bold text-gray-900">{entry.count}</span>
                  </div>
                ))}

                {(!paymentStats?.byStatus || paymentStats.byStatus.length === 0) && (
                  <p className="text-sm text-gray-500">No payment data available yet.</p>
                )}
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}
