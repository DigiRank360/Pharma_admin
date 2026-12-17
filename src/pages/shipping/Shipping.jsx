import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminAPI } from '@/lib/adminAPI';
import api from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Truck, Package, RefreshCw, CheckCircle2 } from 'lucide-react';

export default function Shipping() {
  const queryClient = useQueryClient();

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['shippingOrders'],
    queryFn: () => adminAPI.getAllOrders({ page: 1, limit: 100 }),
  });

  const shipMutation = useMutation({
    mutationFn: (orderId) =>
      api.put(`/shipping/${orderId}/manual-ship`, {
        trackingNumber: `TRK-${Date.now()}`,
        courierName: 'Blue Dart',
        courierPhone: '9999999999',
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['shippingOrders'] });
      queryClient.invalidateQueries({ queryKey: ['adminOrders'] });
    },
  });

  const orders = data?.orders || [];
  const shippingOrders = orders.filter((order) => ['Processing', 'Shipped'].includes(order.orderStatus));

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-600">Logistics</p>
          <h1 className="text-3xl font-black bg-gradient-to-r from-slate-800 via-cyan-700 to-slate-800 bg-clip-text text-transparent">
            Shipping Center
          </h1>
        </div>

        <Button
          variant="outline"
          onClick={() => refetch()}
          className="border-cyan-200 bg-cyan-50 text-cyan-700 hover:bg-cyan-100"
        >
          <RefreshCw className="mr-2 h-4 w-4" />
          Refresh
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {shippingOrders.map((order) => (
          <Card key={order._id} className="border-2 border-cyan-100 shadow-lg hover:shadow-xl transition-all">
            <CardHeader className="bg-gradient-to-r from-cyan-50 to-sky-50 border-b border-cyan-100">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <CardTitle className="text-gray-800 text-lg">
                    #{order._id.slice(-8).toUpperCase()}
                  </CardTitle>
                  <p className="mt-1 text-sm text-gray-600">{order.shippingAddress?.name || order.user?.name || 'Unknown'}</p>
                </div>
                <Badge
                  className={
                    order.orderStatus === 'Shipped'
                      ? 'bg-emerald-100 text-emerald-700 border-emerald-200'
                      : 'bg-amber-100 text-amber-700 border-amber-200'
                  }
                >
                  {order.orderStatus}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4 p-5">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
                <div className="flex items-center gap-2">
                  <Package className="h-4 w-4 text-cyan-600" />
                  <span className="text-sm font-medium text-gray-700">Items</span>
                </div>
                <span className="font-bold text-gray-900">{order.orderItems?.length || 0}</span>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
                <div className="flex items-center gap-2">
                  <Truck className="h-4 w-4 text-cyan-600" />
                  <span className="text-sm font-medium text-gray-700">Amount</span>
                </div>
                <span className="font-black text-gray-900">₹{order.totalPrice?.toLocaleString() || 0}</span>
              </div>

              <div className="rounded-xl border border-dashed border-cyan-200 bg-cyan-50/50 p-3 text-sm text-gray-600">
                {order.shippingAddress?.city || 'City'} • {order.shippingAddress?.state || 'State'}
              </div>

              {order.orderStatus === 'Processing' ? (
                <Button
                  className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white"
                  onClick={() => shipMutation.mutate(order._id)}
                  disabled={shipMutation.isPending}
                >
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  {shipMutation.isPending ? 'Processing...' : 'Mark as Shipped'}
                </Button>
              ) : (
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-sm font-semibold text-emerald-700">
                  Tracking: {order.trackingNumber || 'Manual Dispatch'}
                </div>
              )}
            </CardContent>
          </Card>
        ))}

        {shippingOrders.length === 0 && !isLoading && (
          <div className="md:col-span-2 xl:col-span-3 rounded-2xl border-2 border-dashed border-cyan-200 bg-cyan-50/60 p-10 text-center text-lg font-semibold text-gray-600">
            No orders awaiting shipping
          </div>
        )}
      </div>
    </div>
  );
}
