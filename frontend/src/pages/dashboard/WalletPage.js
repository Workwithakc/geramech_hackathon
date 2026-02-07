import React, { useState } from 'react';
import {
    Wallet, TrendingUp, AlertTriangle, Shield, CheckCircle,
    ArrowRight, DollarSign, Clock, Calendar, AlertOctagon
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/context/AppContext';
import DashboardLayout from '@/components/DashboardLayout';

const WalletPage = () => {
    const { walletState } = useApp();
    const [showReportModal, setShowReportModal] = useState(false);

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(amount);
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">My Earnings Wallet</h1>
                        <p className="text-gray-600 mt-1">Track your revenue and platform commissions</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-green-600 bg-green-50 border-green-200 px-3 py-1">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Verified Garage
                        </Badge>
                    </div>
                </div>

                {/* --- 1. GARAGE WALLET SECTION --- */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Main Balance Card */}
                    <Card className="bg-gradient-to-br from-blue-600 to-blue-800 text-white shadow-xl">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-2 bg-white/20 rounded-lg">
                                    <Wallet className="w-6 h-6 text-white" />
                                </div>
                                <Badge className="bg-white/20 text-white hover:bg-white/30 border-0">
                                    Live Balance
                                </Badge>
                            </div>
                            <div className="mb-1 text-blue-100 text-sm">Current Balance</div>
                            <div className="text-4xl font-bold mb-4">
                                {formatCurrency(walletState.garageBalance)}
                            </div>
                            <div className="flex items-center gap-2 text-xs text-blue-200 bg-blue-900/40 p-2 rounded">
                                <AlertTriangle className="w-3 h-3" />
                                <span>Simulated for prototype demonstration</span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Earnings Breakdown */}
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-gray-500">Commission Rate</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-gray-900">{walletState.commissionRate}%</div>
                            <p className="text-xs text-gray-500 mt-1">Per completed job</p>
                            <div className="mt-4 pt-4 border-t flex justify-between items-center text-sm">
                                <span className="text-gray-600">Total Jobs</span>
                                <span className="font-semibold">{walletState.transactions.length}</span>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Last Transaction */}
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium text-gray-500">Last Payout</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {walletState.transactions.length > 0 ? (
                                <>
                                    <div className="text-2xl font-bold text-green-600">
                                        +{formatCurrency(walletState.transactions[0].garageEarnings)}
                                    </div>
                                    <p className="text-xs text-gray-500 mt-1">
                                        {new Date(walletState.transactions[0].date).toLocaleDateString()}
                                    </p>
                                    <div className="mt-4 pt-4 border-t flex justify-between items-center text-sm">
                                        <span className="text-gray-600">Status</span>
                                        <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                                            Credited
                                        </Badge>
                                    </div>
                                </>
                            ) : (
                                <div className="text-gray-500 text-sm py-4">No transactions yet</div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Recent Transactions List */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Clock className="w-5 h-5 text-gray-600" />
                            Recent Transactions
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        {walletState.transactions.length > 0 ? (
                            <div className="space-y-4">
                                {walletState.transactions.slice(0, 5).map((tx) => (
                                    <div key={tx.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                                <CheckCircle className="w-5 h-5 text-green-600" />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-900">{tx.service || 'Car Service'}</p>
                                                <p className="text-xs text-gray-500">{new Date(tx.date).toLocaleString()}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <div className="font-bold text-green-600">+{formatCurrency(tx.garageEarnings)}</div>
                                            <div className="text-xs text-gray-500">
                                                {formatCurrency(tx.amount)} - {formatCurrency(tx.commission)} (Fee)
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8 text-gray-500">
                                No recent transactions found. Complete a booking to see earnigns.
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* --- 2. HOW MONEY FLOWS SECTION --- */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card className="bg-gray-900 text-white border-0">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <DollarSign className="w-5 h-5 text-yellow-400" />
                                How Money Flows
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center justify-between py-8 px-4">
                                <div className="flex flex-col items-center">
                                    <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mb-2">
                                        <div className="text-2xl">👤</div>
                                    </div>
                                    <span className="text-sm font-medium">Customer</span>
                                </div>

                                <div className="flex-1 flex flex-col items-center px-2">
                                    <div className="w-full h-0.5 bg-gray-600 relative">
                                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gray-800 px-2 text-xs text-gray-400">
                                            Pays via App
                                        </div>
                                        <div className="absolute right-0 -top-1 w-2 h-2 bg-gray-600 rotate-45 transform translate-x-1"></div>
                                    </div>
                                </div>

                                <div className="flex flex-col items-center">
                                    <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mb-2 shadow-lg z-10">
                                        <span className="font-bold text-xl">App</span>
                                    </div>
                                    <span className="text-sm font-medium text-blue-300">Deducts {walletState.commissionRate}%</span>
                                </div>

                                <div className="flex-1 flex flex-col items-center px-2">
                                    <div className="w-full h-0.5 bg-gray-600 relative">
                                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gray-800 px-2 text-xs text-gray-400">
                                            Net Credit
                                        </div>
                                        <div className="absolute right-0 -top-1 w-2 h-2 bg-gray-600 rotate-45 transform translate-x-1"></div>
                                    </div>
                                </div>

                                <div className="flex flex-col items-center">
                                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-2">
                                        <div className="text-2xl">🔧</div>
                                    </div>
                                    <span className="text-sm font-medium">Garage</span>
                                </div>
                            </div>
                            <div className="bg-gray-800 p-4 rounded-lg text-sm text-gray-300 mt-2">
                                <p>
                                    <strong>Transparent Model:</strong> Customers pay full amount in-app.
                                    We instantly deduct our platform fee and credit the rest to your garage wallet.
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* --- 3. BUSINESS MODEL SUMMARY --- */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-blue-600" />
                                How Geramech Makes Money
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                                    <div className="font-bold text-blue-800 text-lg mb-1">0 Upfront Cost</div>
                                    <p className="text-xs text-blue-600">Free mainly for users & garages to join.</p>
                                </div>
                                <div className="p-4 bg-purple-50 rounded-xl border border-purple-100">
                                    <div className="font-bold text-purple-800 text-lg mb-1">Pay-per-Job</div>
                                    <p className="text-xs text-purple-600">We only earn when you earn.</p>
                                </div>
                                <div className="p-4 bg-green-50 rounded-xl border border-green-100">
                                    <div className="font-bold text-green-800 text-lg mb-1">{walletState.commissionRate}% Fee</div>
                                    <p className="text-xs text-green-600">Standard commission on completed services.</p>
                                </div>
                                <div className="p-4 bg-orange-50 rounded-xl border border-orange-100">
                                    <div className="font-bold text-orange-800 text-lg mb-1">Scalable</div>
                                    <p className="text-xs text-orange-600">Revenue grows with service volume.</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* --- 4. COMPLIANCE SECTION --- */}
                <Card className="border-red-200 bg-red-50">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-red-700">
                            <Shield className="w-5 h-5" />
                            Platform Rules
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="space-y-2">
                                <h3 className="font-bold text-red-900">Why Payments Must Be In-App?</h3>
                                <ul className="text-sm text-red-700 space-y-1 list-disc list-inside">
                                    <li>Protects customers from fraud & overcharging</li>
                                    <li>Ensures verifying service quality</li>
                                    <li>Maintains your "Verified Garage" status</li>
                                </ul>
                            </div>

                            <div className="flex flex-col items-center gap-2 w-full md:w-auto">
                                <Button
                                    variant="destructive"
                                    className="w-full md:w-auto bg-red-600 hover:bg-red-700"
                                    onClick={() => setShowReportModal(true)}
                                >
                                    <AlertOctagon className="w-4 h-4 mr-2" />
                                    Report Off-App Payment
                                </Button>
                                <p className="text-[10px] text-red-500 uppercase tracking-wider font-bold">Anti-Loophole Policy</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Mock Violation Modal */}
                {showReportModal && (
                    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
                        <Card className="w-full max-w-md border-red-500 shadow-2xl">
                            <CardHeader className="bg-red-50 border-b border-red-100">
                                <CardTitle className="text-red-700 flex items-center gap-2">
                                    <AlertTriangle className="w-6 h-6" />
                                    Policy Violation Prediction
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-6 text-center">
                                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <AlertOctagon className="w-10 h-10 text-red-600" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Simulated Action</h3>
                                <p className="text-gray-600 mb-6">
                                    In a real scenario, this action would flag the garage for policy violation.
                                </p>
                                <div className="bg-red-50 p-4 rounded-lg border border-red-200 mb-6">
                                    <p className="font-bold text-red-800">Consequence:</p>
                                    <p className="text-red-600">Garage status would change to <span className="font-bold text-red-700">🔴 SUSPENDED</span> immediately.</p>
                                </div>
                                <Button onClick={() => setShowReportModal(false)} className="w-full">
                                    Understood (Close Prototype)
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                )}

            </div>
        </DashboardLayout>
    );
};

export default WalletPage;
