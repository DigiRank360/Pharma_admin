import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminAPI } from '@/lib/adminAPI';
import api from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { RefreshCw, PackageCheck, Truck, XCircle } from 'lucide-react';

const statusOptions = ['', 'Requested', 'Approved', 'PickupScheduled', 'Picked', 'Completed', 'Rejected'];

export default function Returns() {
  const queryClient = useQueryClient();
  const [status, setStatus] = useState('');

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['adminReturns', status],
    queryFn: () => adminAPI.getAllReturns({ page: 1, limit: 20, status }),
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, nextStatus }) =>
      api.put(`/returns/admin/${id}/status`, {
        status: nextStatus,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminReturns'] });
    },
  });

  const getStatusBadge = (value) => {
    const map = {
      Requested: 'bg-sky-100 text-sky-700 border-sky-200',
      Approved: 'bg-amber-100 text-amber-700 border-amber-200',
      PickupScheduled: 'bg-indigo-100 text-indigo-700 border-indigo-200',
      Picked: 'bg-cyan-100 text-cyan-700 border-cyan-200',
      Completed: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      Rejected: 'bg-red-100 text-red-700 border-red-200',
    };
    return map[value] || 'bg-slate-100 text-slate-700 border-slate-200';
  };

  const returns = data?.returns || [];

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-600">Order Recovery</p>
          <h1 className="text-3xl font-black bg-gradient-to-r from-slate-800 via-amber-700 to-slate-800 bg-clip-text text-transparent">
            Return Requests
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-xl border border-amber-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 outline-none focus:ring-2 focus:ring-amber-300"
          >
            <option value="">All Status</option>
            {statusOptions.filter(Boolean).map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>

          <Button
            variant="outline"
            onClick={() => refetch()}
            className="border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh
          </Button>
        </div>
      </div>

      <Card className="border-2 border-amber-100 shadow-xl overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-100">
          <CardTitle className="text-gray-800">Return Queue</CardTitle>
        </CardHeader>

        <CardContent className="p-0">
          {isLoading ? (
            <div className="py-12 text-center text-sm font-semibold text-gray-500 animate-pulse">Loading returns...</div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50/50">
                    <TableHead className="font-bold">Order</TableHead>
                    <TableHead className="font-bold">Customer</TableHead>
                    <TableHead className="font-bold">Type</TableHead>
                    <TableHead className="font-bold">Reason</TableHead>
                    <TableHead className="font-bold">Status</TableHead>
                    <TableHead className="text-right font-bold">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {returns.map((item) => (
                    <TableRow key={item._id} className="hover:bg-amber-50/30 transition-colors">
                      <TableCell className="font-semibold text-violet-700">
                        {item.order?._id?.slice(-8).toUpperCase() || 'N/A'}
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-bold text-gray-900">{item.user?.name || 'Unknown'}</p>
                          <p className="text-xs text-gray-500">{item.user?.email || 'N/A'}</p>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium text-gray-700">{item.returnType}</TableCell>
                      <TableCell className="text-gray-600 max-w-xs">{item.reason}</TableCell>
                      <TableCell>
                        <Badge className={getStatusBadge(item.returnStatus)}>{item.returnStatus}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          {item.returnStatus === 'Requested' && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateStatusMutation.mutate({ id: item._id, nextStatus: 'Approved' })}
                              className="border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                            >
                              <PackageCheck className="mr-1 h-4 w-4" />
                              Approve
                            </Button>
                          )}

                          {item.returnStatus === 'Approved' && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateStatusMutation.mutate({ id: item._id, nextStatus: 'PickupScheduled' })}
                              className="border-indigo-200 text-indigo-700 hover:bg-indigo-50"
                            >
                              <Truck className="mr-1 h-4 w-4" />
                              Schedule
                            </Button>
                          )}

                          {item.returnStatus === 'PickupScheduled' && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateStatusMutation.mutate({ id: item._id, nextStatus: 'Picked' })}
                              className="border-cyan-200 text-cyan-700 hover:bg-cyan-50"
                            >
                              <Truck className="mr-1 h-4 w-4" />
                              Picked
                            </Button>
                          )}

                          {item.returnStatus === 'Picked' && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateStatusMutation.mutate({ id: item._id, nextStatus: 'Completed' })}
                              className="border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                            >
                              <PackageCheck className="mr-1 h-4 w-4" />
                              Complete
                            </Button>
                          )}

                          {['Requested', 'Approved', 'PickupScheduled', 'Picked'].includes(item.returnStatus) && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => updateStatusMutation.mutate({ id: item._id, nextStatus: 'Rejected' })}
                              className="border-red-200 text-red-700 hover:bg-red-50"
                            >
                              <XCircle className="mr-1 h-4 w-4" />
                              Reject
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}

                  {returns.length === 0 && !isLoading && (
                    <TableRow>
                      <TableCell colSpan={6} className="py-12 text-center text-lg font-semibold text-gray-500">
                        No return requests found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
