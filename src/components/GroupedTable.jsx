// GroupedTable.jsx
import React, { useEffect, useState } from "react";
import Table from "./Table";
import ChevronRightOutlinedIcon from "@mui/icons-material/ChevronRightOutlined";
import ExpandMoreOutlinedIcon from "@mui/icons-material/ExpandMoreOutlined";

export default function GroupedTable({
    data = [],
    columns,
    groupByKey = "vendor",
    childrenKey = "orders",
    pageInfo,
    onPageChange,
    config,
}) {
    const [expanded, setExpanded] = useState({});

    // 🔹 Default-ah ellame open panna
    useEffect(() => {
        if (data) {
            const initialExpanded = {};
            data.forEach((vendor) => {
                initialExpanded[vendor[groupByKey]] = true; // default open
            });
            setExpanded(initialExpanded);
        }
    }, [data, groupByKey]);

    const toggleExpand = (key) => {
        setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    // Flatten data → vendor rows + child rows
    const flatData = [];
    data.forEach((item) => {
        flatData.push({
            __isGroup: true,
            [groupByKey]: item[groupByKey],
        });

        if (expanded[item[groupByKey]]) {
            item[childrenKey]?.forEach((child) =>
                flatData.push({
                    __isGroup: false,
                    ...child,
                })
            );
        }
    });

    // Inject vendor column at first
    const modifiedColumns = [
        {
            Header: groupByKey,
            accessor: groupByKey,
            Cell: ({ row, value }) => {
                const original = row.original;
                if (original.__isGroup) {
                    return (
                        <div
                            className="cursor-pointer flex items-center gap-1"
                            onClick={() => toggleExpand(original[groupByKey])}
                        >
                            {expanded[original[groupByKey]] ? (
                                <ExpandMoreOutlinedIcon fontSize="small" />
                            ) : (
                                <ChevronRightOutlinedIcon fontSize="small" />
                            )}
                            {original[groupByKey]}
                        </div>
                    );
                }
                return null; // child row → vendor col empty
            },
        },
        ...columns,
    ];

    return (
        <Table
            columns={modifiedColumns}
            data={flatData}
            config={{
                ...config,
                pagination: {
                    ...config?.pagination,
                    onPageChange,
                },
            }}
            pageInfo={pageInfo}
        />
    );
}
