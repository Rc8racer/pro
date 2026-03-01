import { useState, useMemo } from "react";
import Card from "../components/Card.jsx";
import Table from "../components/Table.jsx";
import Chart from "../components/Chart.jsx";
import Breadcrumb from '../components/Breadcrumb.jsx';
import { reportsSalesColumns, reportsSalesData } from '../constants/mock.js';
import { renderers } from '../constants/config.js';
import DynamicFilter from "../components/ReportFilter.jsx";
import { exportToCSV, exportToExcel } from "../utils/exportUtils.js";

import TableChartOutlinedIcon from '@mui/icons-material/TableChartOutlined';
import InsertChartOutlinedIcon from '@mui/icons-material/InsertChartOutlined';
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import PointOfSaleOutlinedIcon from '@mui/icons-material/PointOfSaleOutlined';
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined';
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

const handleLinkClick = (rowData, field) => {
    console.log("Link Clicked:", field, rowData);
};

const filterConfig = {
    name: { type: "text", placeholder: "Search Name" },
    status: { type: "select", options: ["Active", "Inactive"], placeholder: "Select Status" },
    date: { type: "date", placeholder: "Select Date" },
};

const tableConfig = {
    addButton: {
        show: false,
        label: "Add",
        route: "/products/add",
    },
    globalFilter: {
        enabled: false,
        serverSide: false,
        onSearch: (value) => {
            console.log("Server Search Triggered:", value);
        },
    },
    columnManager: {
        enabled: false,
        exclude: ["action"],
    },
    filters: {
        enabled: false,
        onClick: () => console.log("Filters Clicked"),
    },
    export: {
        enabled: false,
        options: [
            { label: "Export as CSV", value: "csv" },
            { label: "Export as Excel", value: "excel" },
        ],
        onExport: (type, data) => {
            if (type === "csv") {
                exportToCSV(data);
            } else if (type === "excel") {
                exportToExcel(data);
            }
        },
    },
    actions: {}
};

const reportsChipData = [
    {
        title: 'Total Sales',
        value: '$148,520',
        icon: <PointOfSaleOutlinedIcon fontSize="medium" />,
        color: '#10b981',
        change: '+12.5%',
        isPositive: true,
    },
    {
        title: 'Purchases',
        value: '$86,340',
        icon: <ShoppingCartOutlinedIcon fontSize="medium" />,
        color: '#f97316',
        change: '+8.2%',
        isPositive: false,
    },
    {
        title: 'Salaries Paid',
        value: '$24,800',
        icon: <PeopleOutlinedIcon fontSize="medium" />,
        color: '#8b5cf6',
        change: '0%',
        isPositive: true,
    },
    {
        title: 'Net Profit',
        value: '$37,380',
        icon: <AccountBalanceWalletOutlinedIcon fontSize="medium" />,
        color: '#3b82f6',
        change: '+18.3%',
        isPositive: true,
    },
];

const Reports = () => {
    const [isChart, setIsChart] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [timePeriod, setTimePeriod] = useState("monthly");

    const pageSize = 10;
    const totalPages = Math.ceil(reportsSalesData.length / pageSize);
    const from = (currentPage - 1) * pageSize + 1;
    const to = Math.min(currentPage * pageSize, reportsSalesData.length);
    const pageInfo = {
        page: currentPage,
        totalPages,
        from,
        to,
        total: reportsSalesData.length,
    };

    tableConfig.pagination = {
        serverSide: false,
        pageSize,
        page: currentPage,
        onPageChange: (page) => setCurrentPage(page),
    };

    const lineChartOption = useMemo(() => ({
        color: ['#10b981', '#3b82f6', '#f97316', '#8b5cf6'],
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderColor: '#e5e7eb',
            borderWidth: 1,
            textStyle: { color: '#374151' }
        },
        legend: {
            data: ['Sales', 'Purchases', 'Salaries', 'Profit'],
            bottom: 0,
            textStyle: { color: '#6b7280' }
        },
        grid: { left: '3%', right: '4%', bottom: '60px', top: '10px', containLabel: true },
        xAxis: {
            type: 'category',
            data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            axisLine: { lineStyle: { color: '#e5e7eb' } },
            axisLabel: { color: '#6b7280' }
        },
        yAxis: {
            type: 'value',
            axisLine: { show: false },
            splitLine: { lineStyle: { color: '#f3f4f6' } },
            axisLabel: { color: '#6b7280', formatter: '${value}' } // eslint-disable-line no-template-curly-in-string
        },
        series: [
            {
                name: 'Sales',
                type: 'line',
                smooth: true,
                lineStyle: { width: 3 },
                areaStyle: { opacity: 0.1 },
                data: [12400, 14200, 13800, 15600, 14800, 16200, 15400, 17800, 16500, 18200, 17400, 19800],
            },
            {
                name: 'Purchases',
                type: 'line',
                smooth: true,
                lineStyle: { width: 3 },
                data: [7200, 8100, 7800, 8900, 8400, 9200, 8800, 10200, 9400, 10800, 9800, 11200],
            },
            {
                name: 'Salaries',
                type: 'line',
                smooth: true,
                lineStyle: { width: 3 },
                data: [2400, 2400, 2400, 2600, 2600, 2600, 2800, 2800, 2800, 3000, 3000, 3000],
            },
            {
                name: 'Profit',
                type: 'line',
                smooth: true,
                lineStyle: { width: 3 },
                areaStyle: { opacity: 0.1 },
                data: [2800, 3700, 3600, 4100, 3800, 4400, 3800, 4800, 4300, 4400, 4600, 5600],
            },
        ],
    }), []);

    const barChartOption = useMemo(() => ({
        color: ['#3b82f6'],
        tooltip: {
            trigger: 'axis',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            borderColor: '#e5e7eb',
            borderWidth: 1,
            textStyle: { color: '#374151' }
        },
        grid: { left: '3%', right: '4%', bottom: '3%', top: '10px', containLabel: true },
        xAxis: {
            type: 'category',
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            axisLine: { lineStyle: { color: '#e5e7eb' } },
            axisLabel: { color: '#6b7280' }
        },
        yAxis: {
            type: 'value',
            axisLine: { show: false },
            splitLine: { lineStyle: { color: '#f3f4f6' } },
            axisLabel: { color: '#6b7280' }
        },
        series: [
            {
                name: 'Bills',
                type: 'bar',
                barWidth: '60%',
                itemStyle: {
                    borderRadius: [6, 6, 0, 0],
                    color: {
                        type: 'linear',
                        x: 0, y: 0, x2: 0, y2: 1,
                        colorStops: [
                            { offset: 0, color: '#3b82f6' },
                            { offset: 1, color: '#60a5fa' }
                        ]
                    }
                },
                data: [145, 132, 158, 142, 189, 210, 178],
            },
        ],
    }), []);

    const donutChartOption = useMemo(() => ({
        color: ['#10b981', '#f97316', '#8b5cf6', '#3b82f6'],
        tooltip: {
            trigger: 'item',
            formatter: '{b}: ${c} ({d}%)' // eslint-disable-line no-template-curly-in-string
        },
        legend: {
            orient: 'vertical',
            right: '5%',
            top: 'center',
            textStyle: { color: '#6b7280', fontSize: 12 }
        },
        series: [
            {
                name: 'Breakdown',
                type: 'pie',
                radius: ['45%', '70%'],
                center: ['35%', '50%'],
                avoidLabelOverlap: false,
                itemStyle: {
                    borderRadius: 8,
                    borderColor: '#fff',
                    borderWidth: 3
                },
                label: { show: false },
                emphasis: {
                    label: { show: true, fontSize: 14, fontWeight: 'bold' }
                },
                data: [
                    { value: 148520, name: 'Sales' },
                    { value: 86340, name: 'Purchases' },
                    { value: 24800, name: 'Salaries' },
                    { value: 37380, name: 'Net Profit' },
                ],
            },
        ],
    }), []);

    return (
        <div className="flex flex-col gap-5 lg:gap-6 bg-gray-50/50 min-h-screen">

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <Breadcrumb items={[{ label: "Reports" }]} />

                <div className="flex items-center gap-3">
                    <div className="flex gap-1 bg-gray-100 p-1 rounded-full">
                        {["daily", "weekly", "monthly"].map((period) => (
                            <button
                                key={period}
                                className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-all duration-200 ${timePeriod === period
                                        ? "bg-white text-blue-600 shadow-sm"
                                        : "text-gray-600 hover:text-gray-800"
                                    }`}
                                onClick={() => setTimePeriod(period)}
                            >
                                {period}
                            </button>
                        ))}
                    </div>

                    <div className="flex bg-gray-100 p-1 rounded-lg">
                        <button
                            onClick={() => setIsChart(false)}
                            className={`flex items-center justify-center w-9 h-9 rounded-md transition-all duration-200 ${!isChart ? "bg-white text-blue-600 shadow-sm" : "text-gray-500 hover:text-gray-700"
                                }`}
                        >
                            <TableChartOutlinedIcon fontSize="small" />
                        </button>
                        <button
                            onClick={() => setIsChart(true)}
                            className={`flex items-center justify-center w-9 h-9 rounded-md transition-all duration-200 ${isChart ? "bg-white text-blue-600 shadow-sm" : "text-gray-500 hover:text-gray-700"
                                }`}
                        >
                            <InsertChartOutlinedIcon fontSize="small" />
                        </button>
                    </div>
                </div>
            </div>

            <DynamicFilter
                config={filterConfig}
                onFilterChange={(filters) => console.log(filters)}
            />

            {isChart ? (
                <div className="flex flex-col gap-5 lg:gap-6">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="flex gap-3 bg-gradient-to-r from-gray-50 to-transparent items-centervpy-4 py-4 px-5 border-b border-gray-100">
                            <div className="p-2 bg-gray-100 rounded-lg">
                                <TrendingUpOutlinedIcon className="text-gray-600" fontSize="small" />
                            </div>
                            <div>
                                <h3 className="text-base font-semibold text-gray-800">Profit Calculation Summary</h3>
                                <p className="text-xs text-gray-500 mt-1">Net Profit = Total Sales - (Purchases + Salaries)</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5">
                            <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
                                <p className="text-sm text-emerald-600 font-medium">Total Sales</p>
                                <p className="text-2xl font-bold text-emerald-700 mt-1">$148,520</p>
                            </div>
                            <div className="bg-orange-50 rounded-xl p-4 border border-orange-100">
                                <p className="text-sm text-orange-600 font-medium">Total Purchases</p>
                                <p className="text-2xl font-bold text-orange-700 mt-1">- $86,340</p>
                            </div>
                            <div className="bg-purple-50 rounded-xl p-4 border border-purple-100">
                                <p className="text-sm text-purple-600 font-medium">Total Salaries</p>
                                <p className="text-2xl font-bold text-purple-700 mt-1">- $24,800</p>
                            </div>
                            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                                <p className="text-sm text-blue-600 font-medium">Net Profit</p>
                                <p className="text-2xl font-bold text-blue-700 mt-1">= $37,380</p>
                            </div>
                        </div>
                    </div>
                    {/* <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5">
                        {reportsChipData.map((item, idx) => (
                            <div key={idx} className="relative">
                                <Card {...item} />
                                <div className={`absolute bottom-3 right-4 flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                                    item.isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                }`}>
                                    {item.isPositive ? (
                                        <ArrowUpwardIcon sx={{ fontSize: 12 }} />
                                    ) : (
                                        <ArrowDownwardIcon sx={{ fontSize: 12 }} />
                                    )}
                                    {item.change}
                                </div>
                            </div>
                        ))}
                    </div> */}

                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-gradient-to-r from-green-50 to-transparent gap-3 py-4 px-5 border-b border-gray-100">
                            <div className="flex gap-3 items-center">
                                <div className="p-2 bg-emerald-100 rounded-lg">
                                    <TrendingUpOutlinedIcon className="text-emerald-600" fontSize="small" />
                                </div>
                                <div>
                                    <h3 className="text-base font-semibold text-gray-800">Financial Overview</h3>
                                    <p className="text-xs text-gray-500">Sales, Purchases, Salaries & Profit Trends</p>
                                </div>
                            </div>
                        </div>
                        <div className="p-2 sm:p-4">
                            <Chart option={lineChartOption} height="380px" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5">

                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="flex gap-3 items-center py-4 px-5 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-transparent">
                                <div className="p-2 bg-blue-100 rounded-lg">
                                    <ReceiptLongOutlinedIcon className="text-blue-600" fontSize="small" />
                                </div>
                                <div>
                                    <h3 className="text-base font-semibold text-gray-800">Daily Transactions</h3>
                                    <p className="text-xs text-gray-500">Number of bills per day</p>
                                </div>
                            </div>
                            <div className="p-2 sm:p-4">
                                <Chart option={barChartOption} height="300px" />
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="flex gap-3 items-center py-4 px-5 border-b border-gray-100 bg-gradient-to-r from-purple-50 to-transparent">
                                <div className="p-2 bg-purple-100 rounded-lg">
                                    <AccountBalanceWalletOutlinedIcon className="text-purple-600" fontSize="small" />
                                </div>
                                <div>
                                    <h3 className="text-base font-semibold text-gray-800">Profit Breakdown</h3>
                                    <p className="text-xs text-gray-500">Revenue distribution overview</p>
                                </div>
                            </div>
                            <div className="p-2 sm:p-4">
                                <Chart option={donutChartOption} height="300px" />
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="py-4 px-5 border-b border-gray-100">
                        <h3 className="text-base font-semibold text-gray-800">Sales Data</h3>
                        <p className="text-xs text-gray-500 mt-0.5">Detailed daily sales report</p>
                    </div>
                    <div className="overflow-x-auto">
                        <Table
                            columns={reportsSalesColumns}
                            data={reportsSalesData.slice(from - 1, to)}
                            renderers={renderers}
                            onLinkClick={handleLinkClick}
                            config={tableConfig}
                            pageInfo={pageInfo}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}

export default Reports;
