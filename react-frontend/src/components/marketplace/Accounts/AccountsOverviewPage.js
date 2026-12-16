import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from 'primereact/button';
import client from '../../../services/restClient';
import ProjectLayout from '../../Layouts/ProjectLayout';
import '../marketplace.css';

const money = (value) =>
    new Intl.NumberFormat('en-MY', { style: 'currency', currency: 'MYR' }).format(Number(value || 0));

const rowsOf = (result) => (Array.isArray(result) ? result : result?.data || []);

const STEPS = [
    { step: '1', title: 'Customers & products', text: 'Keep your customer list and sellable products up to date.', to: '/app/customers', action: 'Manage customers', icon: 'pi-users' },
    { step: '2', title: 'Send a quotation', text: 'Price the work, send the quote, then convert it when accepted.', to: '/app/quotations', action: 'Open quotations', icon: 'pi-file-edit' },
    { step: '3', title: 'Issue an invoice', text: 'Bill the customer from a quote or create an invoice directly.', to: '/app/invoices', action: 'Open invoices', icon: 'pi-file' },
    { step: '4', title: 'Record payment', text: 'When money arrives, mark the invoice paid so balances stay correct.', to: '/app/invoices', action: 'Go to invoices', icon: 'pi-wallet' }
];

const AccountsOverviewPage = () => {
    const navigate = useNavigate();
    const [summary, setSummary] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let cancelled = false;
        const load = async () => {
            setLoading(true);
            setError('');
            try {
                const [customers, quotations, invoices, payments] = await Promise.all([
                    client.service('customers').find({ query: { $limit: 200, active: true } }),
                    client.service('quotations').find({
                        query: {
                            $limit: 200,
                            $sort: { createdAt: -1 },
                            $populate: [{ path: 'customer', service: 'customers', select: ['name'] }]
                        }
                    }),
                    client.service('invoices').find({
                        query: {
                            $limit: 200,
                            $sort: { createdAt: -1 },
                            $populate: [{ path: 'customer', service: 'customers', select: ['name'] }]
                        }
                    }),
                    client.service('payments').find({
                        query: {
                            $limit: 200,
                            status: 'Completed',
                            $sort: { paymentDate: -1 },
                            $populate: [
                                { path: 'customer', service: 'customers', select: ['name'] },
                                { path: 'invoice', service: 'invoices', select: ['reference'] }
                            ]
                        }
                    })
                ]);

                if (cancelled) return;
                const invoiceRows = rowsOf(invoices);
                const paymentRows = rowsOf(payments);
                const quoteRows = rowsOf(quotations);
                const customerRows = rowsOf(customers);
                const openInvoices = invoiceRows.filter((row) => !['Paid', 'Cancelled', 'Draft'].includes(row.status));
                const overdue = invoiceRows.filter((row) => row.status === 'Overdue');
                const receivable = openInvoices.reduce((sum, row) => sum + Number(row.balance || 0), 0);
                const collected = paymentRows.reduce((sum, row) => sum + Number(row.amount || 0), 0);
                const openQuotes = quoteRows.filter((row) => ['Draft', 'Sent'].includes(row.status));

                setSummary({
                    customers: customers?.total || customerRows.length,
                    openQuotes,
                    openInvoices,
                    overdue,
                    receivable,
                    collected,
                    recentPayments: paymentRows.slice(0, 6)
                });
            } catch (err) {
                if (!cancelled) setError('We could not load your accounts. Please try again.');
            } finally {
                if (!cancelled) setLoading(false);
            }
        };
        load();
        return () => {
            cancelled = true;
        };
    }, []);

    const cards = [
        { label: 'Money to collect', value: summary ? money(summary.receivable) : '—', icon: 'pi-wallet', to: '/app/invoices' },
        { label: 'Overdue invoices', value: summary?.overdue.length ?? '—', icon: 'pi-clock', to: '/app/invoices' },
        { label: 'Open quotations', value: summary?.openQuotes.length ?? '—', icon: 'pi-file-edit', to: '/app/quotations' },
        { label: 'Active customers', value: summary?.customers ?? '—', icon: 'pi-users', to: '/app/customers' }
    ];

    return (
        <ProjectLayout>
            <div className="mp-page mp-accounts">
                <div className="flex justify-content-between align-items-start flex-wrap gap-3 mb-4">
                    <div>
                        <span className="mp-kicker mp-kicker-accounts">YOUR BUSINESS AT A GLANCE</span>
                        <h1 className="mp-title">Accounts overview</h1>
                        <p className="mp-lead">See what is owed, what needs attention, and what comes next.</p>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                        <Button label="New quotation" icon="pi pi-plus" className="p-button-outlined" onClick={() => navigate('/app/quotations')} />
                        <Button label="New invoice" icon="pi pi-plus" onClick={() => navigate('/app/invoices')} />
                    </div>
                </div>

                {error ? <p className="text-red-600">{error}</p> : null}

                <div className="mp-stat-grid mb-3">
                    {cards.map((card) => (
                        <button type="button" className="mp-ac-stat" key={card.label} onClick={() => navigate(card.to)}>
                            <span className="mp-ac-stat-top">
                                <span>{card.label}</span>
                                <i className={`pi ${card.icon}`} />
                            </span>
                            <strong>{loading ? '…' : card.value}</strong>
                        </button>
                    ))}
                </div>

                <div className="grid">
                    <div className="col-12 md:col-6">
                        <div className="mp-panel">
                            <h3 className="mt-0">Awaiting payment</h3>
                            {(summary?.openInvoices || []).slice(0, 6).map((row) => (
                                <div className="mp-row" key={row._id}>
                                    <span>
                                        {row.reference} · {row.customer?.name || 'Customer'}
                                    </span>
                                    <strong>{money(row.balance)}</strong>
                                </div>
                            ))}
                            {!loading && !error && summary?.openInvoices?.length === 0 ? <p className="text-600">No outstanding invoices.</p> : null}
                            <Button label="View invoices" className="p-button-text mt-2" onClick={() => navigate('/app/invoices')} />
                        </div>
                    </div>
                    <div className="col-12 md:col-6">
                        <div className="mp-panel">
                            <h3 className="mt-0">Your accounts workflow</h3>
                            {STEPS.map((item) => (
                                <button type="button" className="mp-row mp-step-btn" key={item.step} onClick={() => navigate(item.to)}>
                                    <span>
                                        <strong className="mr-2">0{item.step}</strong>
                                        {item.title}
                                    </span>
                                    <i className={`pi ${item.icon}`} />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </ProjectLayout>
    );
};

export default AccountsOverviewPage;
