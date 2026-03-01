import React, { useState, useMemo } from "react";
import Card from "../components/Card.jsx";
import Table from "../components/Table.jsx";
import Chart from "../components/Chart.jsx";
import Breadcrumb from "../components/Breadcrumb.jsx";

import {
  dashbaordColumns,
  dashbaordData,
  dashboardBarChartOption,
  dashboardChip,
  dashboardPaymentData,
} from "../constants/mock.js";

import { renderers } from "../constants/config.js";

import AttachMoneyOutlinedIcon from '@mui/icons-material/AttachMoneyOutlined';
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined';
import SellOutlinedIcon from '@mui/icons-material/SellOutlined';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';

import { useTranslation } from "react-i18next";

const handleLinkClick = (rowData, field) => {
  console.log("Link Clicked:", field, rowData);
};

const Dashboard = () => {
  const { t } = useTranslation();
  const [view, setView] = useState("daily");

  const barChartOption = useMemo(() => {
    let xAxisData = [];
    let seriesData = [];
    let tooltipFormatter;

    if (view === "daily") {
      xAxisData = dashboardBarChartOption.daily.map((d) => t(d.product));
      seriesData = dashboardBarChartOption.daily.map((d) => ({
        value: d.sales,
        name: t(d.product),
      }));
    } else if (view === "weekly") {
      xAxisData = dashboardBarChartOption.weekly.map((d) => d.day);
      seriesData = dashboardBarChartOption.weekly.map((d) => ({
        value: d.sales,
        name: t(d.product),
      }));
    } else if (view === "monthly") {
      xAxisData = dashboardBarChartOption.monthly.map((d) => d.week);
      seriesData = dashboardBarChartOption.monthly.map((d) => ({
        value: d.sales,
        name: t(d.product),
      }));
    }

    tooltipFormatter = (params) =>
      `${params.marker} ${params.data.name}: $${params.data.value.toLocaleString()}`;

    return {
      color: ["#3b82f6", "#8b5cf6", "#06b6d4", "#10b981"],
      tooltip: { trigger: "item", formatter: tooltipFormatter },
      grid: { left: '3%', right: '4%', bottom: '3%', top: '8%', containLabel: true },
      xAxis: {
        type: "category",
        data: xAxisData,
        axisLine: { lineStyle: { color: '#e5e7eb' } },
        axisLabel: { color: '#6b7280', fontSize: 12 }
      },
      yAxis: {
        type: "value",
        axisLine: { show: false },
        splitLine: { lineStyle: { color: '#f3f4f6' } },
        axisLabel: { color: '#6b7280', fontSize: 12 }
      },
      series: [
        {
          type: "bar",
          data: seriesData,
          barWidth: "50%",
          itemStyle: { borderRadius: [8, 8, 0, 0] },
        },
      ],
    };
  }, [view, t]);

  const enhancedPieChartOption = useMemo(() => ({
    color: ['#10b981', '#f43f5e', '#f97316', '#8b5cf6'],
    tooltip: {
      trigger: 'item',
      formatter: '{b}: ${c} ({d}%)'
    },
    legend: {
      orient: 'horizontal',
      bottom: '5%',
      left: 'center',
      textStyle: { color: '#6b7280', fontSize: 12 }
    },
    series: [
      {
        type: 'pie',
        radius: ['40%', '65%'],
        center: ['50%', '40%'],
        avoidLabelOverlap: true,
        itemStyle: {
          borderRadius: 6,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: { show: false },
        emphasis: {
          label: { show: true, fontSize: 14, fontWeight: 'bold' }
        },
        data: [
          { value: 450, name: t("electronics") },
          { value: 320, name: t("clothing") },
          { value: 280, name: t("groceries") },
          { value: 200, name: t("others") },
        ],
      },
    ],
  }), [t]);

  const totalSales = 12850;
  const salesChange = 12.5;

  return (
    <div className="p-4 sm:p-5 lg:p-6 flex flex-col gap-5 lg:gap-6 bg-gray-50/50 min-h-screen">

      <Breadcrumb items={[{ label: t("dashboard") }]} />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5">
        {dashboardChip.map((s, idx) => (
          <Card key={idx} {...s} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 lg:gap-5">

        {/* Payment Summary */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex gap-3 py-4 px-5 items-center border-b border-gray-100 bg-gradient-to-r from-blue-50 to-transparent">
            <div className="p-2 bg-blue-100 rounded-lg">
              <AttachMoneyOutlinedIcon className="text-blue-600" fontSize="small" />
            </div>
            <h3 className="text-base font-semibold text-gray-800">{t("paymentSummary")}</h3>
          </div>

          <div className="bg-white rounded-xl p-4 m-4 border border-blue-100">
            <p className="text-gray-900 text-sm mb-1">{t("totalSalesToday")}</p>
            <div className="flex items-end justify-between">
              <h2 className="text-blue-800 text-2xl sm:text-3xl font-bold">${totalSales.toLocaleString()}</h2>
              <div className="flex items-center gap-1 bg-emerald-100/20 border-emerald-900 border px-2 py-1 rounded-full">
                <ArrowUpwardIcon className="text-emerald-900" sx={{ fontSize: 14 }} />
                <span className="text-emerald-900 text-xs font-medium">+{salesChange}%</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 p-4 sm:p-5">
            {dashboardPaymentData.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-gray-50 hover:bg-gray-100 rounded-xl px-4 py-3 transition-all duration-200 border-l-4"
                style={{ borderColor: item.color }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 flex items-center justify-center bg-white rounded-lg shadow-sm">
                    {item.icon}
                  </div>
                  <div>
                    <span className="text-sm text-gray-500">{item.method}</span>
                    <p className="text-base font-bold" style={{ color: item.color }}>
                      ${item.amount.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="w-12 h-12 relative">
                    <svg className="w-12 h-12 transform -rotate-90">
                      <circle cx="24" cy="24" r="18" fill="none" stroke="#e5e7eb" strokeWidth="4" />
                      <circle
                        cx="24" cy="24" r="18" fill="none"
                        stroke={item.color} strokeWidth="4"
                        strokeDasharray={`${item.percent * 1.13} 113`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-gray-600">
                      {item.percent}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* SALES OVERVIEW */}
        <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 py-4 px-5 border-b border-gray-100">
            <div className="flex gap-3 items-center">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <TrendingUpOutlinedIcon className="text-emerald-600" fontSize="small" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-800">{t("salesOverview")}</h3>
                <p className="text-xs text-gray-500">{t("trackSales")}</p>
              </div>
            </div>

            <div className="flex gap-1 bg-gray-100 p-1 rounded-full w-full sm:w-auto">
              {["daily", "weekly", "monthly"].map((v) => (
                <button
                  key={v}
                  className={`flex-1 sm:flex-none px-4 py-2 rounded-full text-sm font-medium capitalize transition-all duration-200 ${
                    view === v
                      ? "bg-white text-blue-600 shadow-sm"
                      : "text-gray-600 hover:text-gray-800"
                  }`}
                  onClick={() => setView(v)}
                >
                  {t(v)}
                </button>
              ))}
            </div>
          </div>

          <div className="p-2 sm:p-4">
            <Chart option={barChartOption} height="280px" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 lg:gap-5">

        {/* TOP CATEGORIES */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex gap-3 items-center py-4 px-5 border-b border-gray-100 bg-gradient-to-r from-purple-50 to-transparent">
            <div className="p-2 bg-purple-100 rounded-lg">
              <SellOutlinedIcon className="text-purple-600" fontSize="small" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-gray-800">{t("topCategories")}</h3>
              <p className="text-xs text-gray-500">{t("salesByCategory")}</p>
            </div>
          </div>
          <div className="p-2">
            <Chart option={enhancedPieChartOption} height="280px" />
          </div>
        </div>

        {/* Recent Invoices */}
        <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 py-4 px-5 border-b border-gray-100">
            <div className="flex gap-3 items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <DescriptionOutlinedIcon className="text-orange-600" fontSize="small" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-gray-800">{t("recentInvoices")}</h3>
                <p className="text-xs text-gray-500">{t("latestTransactions")}</p>
              </div>
            </div>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium hover:underline">
              {t("viewAll")}
            </button>
          </div>

          <div className="overflow-x-auto">
            <Table
              columns={dashbaordColumns}
              data={dashbaordData}
              renderers={renderers}
              onLinkClick={handleLinkClick}
            />
          </div>
        </div>

      </div>

    </div>
  );
};

export default Dashboard;
