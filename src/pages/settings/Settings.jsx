import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Settings as SettingsIcon, Bell, ShieldCheck, DatabaseZap, Save } from 'lucide-react';

export default function Settings() {
  const [adminUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('adminUser') || '{}');
    } catch {
      return {};
    }
  });

  const [preferences, setPreferences] = useState({
    lowStockAlerts: true,
    orderUpdates: true,
    weeklyReports: true,
  });

  const handleToggle = (key) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6 pb-10">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-600">Administration</p>
        <h1 className="text-3xl font-black bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 bg-clip-text text-transparent">
          System Settings
        </h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="border-2 border-slate-200 shadow-xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-slate-100 to-slate-50 border-b border-slate-200">
            <CardTitle className="flex items-center gap-2 text-gray-800">
              <SettingsIcon className="h-5 w-5 text-slate-600" />
              Admin Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5 p-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Name</p>
                <p className="mt-2 text-lg font-bold text-slate-800">{adminUser.name || 'Admin User'}</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Role</p>
                <div className="mt-2">
                  <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">Administrator</Badge>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Email</p>
              <p className="mt-2 text-lg font-bold text-slate-800">{adminUser.email || 'admin@laptopwale.com'}</p>
            </div>

            <Button className="bg-slate-900 text-white hover:bg-slate-700">
              <Save className="mr-2 h-4 w-4" />
              Save Preferences
            </Button>
          </CardContent>
        </Card>

        <Card className="border-2 border-slate-200 shadow-xl overflow-hidden">
          <CardHeader className="bg-gradient-to-r from-indigo-50 to-violet-50 border-b border-slate-200">
            <CardTitle className="flex items-center gap-2 text-gray-800">
              <Bell className="h-5 w-5 text-violet-600" />
              Alert Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 p-6">
            {[
              { key: 'lowStockAlerts', label: 'Low stock alerts', icon: DatabaseZap },
              { key: 'orderUpdates', label: 'Order status updates', icon: ShieldCheck },
              { key: 'weeklyReports', label: 'Weekly performance reports', icon: SettingsIcon },
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => handleToggle(key)}
                className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left transition hover:border-violet-200 hover:bg-violet-50"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-white p-2 text-violet-600 shadow-sm">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-semibold text-slate-700">{label}</span>
                </div>

                <span
                  className={`inline-flex h-6 w-11 items-center rounded-full p-1 transition ${preferences[key] ? 'bg-emerald-500' : 'bg-slate-300'}`}
                >
                  <span
                    className={`h-4 w-4 rounded-full bg-white transition ${preferences[key] ? 'translate-x-5' : 'translate-x-0'}`}
                  />
                </span>
              </button>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
