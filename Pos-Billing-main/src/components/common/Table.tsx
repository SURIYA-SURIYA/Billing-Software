import React, { useState, useEffect } from "react";
import {
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Filter,
  MoreVertical,
  Eye,
  Edit2,
  Trash2,
  Check,
  X,
  Search,
  AlertCircle,
  Loader2,
} from "lucide-react";
import Button from "./Button";

import Input from "./Input";

export interface Column<T> {
  key: keyof T | string;
  header: string;
  sortable?: boolean;
  filterable?: boolean;
  width?: string;
  align?: "left" | "center" | "right";
  render?: (value: any, row: T) => React.ReactNode;
  cellClassName?: string;
  headerClassName?: string;
}

export interface SortConfig {
  key: string;
  direction: "asc" | "desc";
}

export interface FilterConfig {
  key: string;
  value: string;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  loading?: boolean;
  emptyMessage?: string;
  onRowClick?: (row: T) => void;
  onSort?: (sortConfig: SortConfig) => void;
  onFilter?: (filterConfig: FilterConfig[]) => void;
  selectable?: boolean;
  onSelectionChange?: (selectedRows: T[]) => void;
  pagination?: {
    pageSize: number;
    totalItems: number;
    currentPage: number;
    onPageChange: (page: number) => void;
  };
  actions?: (row: T) => React.ReactNode;
  bulkActions?: React.ReactNode;
  searchable?: boolean;
  onSearch?: (query: string) => void;
  striped?: boolean;
  hoverable?: boolean;
  compact?: boolean;
  className?: string;
  rowClassName?: (row: T, index: number) => string;
  showHeader?: boolean;
  footer?: React.ReactNode;
}

const Table = <T extends Record<string, any>>({
  columns,
  data,
  loading = false,
  emptyMessage = "No data available",
  onRowClick,
  onSort,
  onFilter,
  selectable = false,
  onSelectionChange,
  pagination,
  actions,
  bulkActions,
  searchable = false,
  onSearch,
  striped = true,
  hoverable = true,
  compact = false,
  className = "",
  rowClassName,
  showHeader = true,
  footer,
}: TableProps<T>) => {
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);
  const [selectedRows, setSelectedRows] = useState<T[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<FilterConfig[]>([]);
  const [showColumnFilters, setShowColumnFilters] = useState(false);
  const [displayData, setDisplayData] = useState<T[]>(data);

  // Handle sort
  const handleSort = (key: string) => {
    if (!sortConfig || sortConfig.key !== key) {
      const newSortConfig: SortConfig = { key, direction: "asc" };
      setSortConfig(newSortConfig);
      onSort?.(newSortConfig);
    } else if (sortConfig.direction === "asc") {
      const newSortConfig: SortConfig = { key, direction: "desc" };
      setSortConfig(newSortConfig);
      onSort?.(newSortConfig);
    } else {
      setSortConfig(null);
      onSort?.({ key: "", direction: "asc" });
    }
  };

  // Handle selection
  const handleSelectAll = () => {
    if (selectedRows.length === displayData.length) {
      setSelectedRows([]);
      onSelectionChange?.([]);
    } else {
      setSelectedRows([...displayData]);
      onSelectionChange?.([...displayData]);
    }
  };

  const handleSelectRow = (row: T) => {
    const isSelected = selectedRows.includes(row);
    let newSelection: T[];

    if (isSelected) {
      newSelection = selectedRows.filter((r) => r !== row);
    } else {
      newSelection = [...selectedRows, row];
    }

    setSelectedRows(newSelection);
    onSelectionChange?.(newSelection);
  };

  // Handle search
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    onSearch?.(query);
  };

  // Handle filter
  const handleFilterChange = (key: string, value: string) => {
    const newFilters = filters.filter((f) => f.key !== key);
    if (value.trim()) {
      newFilters.push({ key, value });
    }
    setFilters(newFilters);
    onFilter?.(newFilters);
  };

  // Apply local sorting and filtering
  useEffect(() => {
    let result = [...data];

    // Apply search
    if (searchQuery) {
      result = result.filter((row) =>
        columns.some((col) => {
          const value = row[col.key as keyof T];
          return String(value).toLowerCase().includes(searchQuery.toLowerCase());
        })
      );
    }

    // Apply filters
    if (filters.length > 0) {
      result = result.filter((row) =>
        filters.every((filter) => {
          const value = row[filter.key as keyof T];
          return String(value).toLowerCase().includes(filter.value.toLowerCase());
        })
      );
    }

    // Apply local sorting
    if (sortConfig && sortConfig.key) {
      result.sort((a, b) => {
        const aValue = a[sortConfig.key as keyof T];
        const bValue = b[sortConfig.key as keyof T];

        if (aValue === bValue) return 0;
        if (aValue == null) return 1;
        if (bValue == null) return -1;

        const comparison = String(aValue).localeCompare(String(bValue));
        return sortConfig.direction === "asc" ? comparison : -comparison;
      });
    }

    setDisplayData(result);
  }, [data, sortConfig, searchQuery, filters, columns]);

  // Get sort indicator
  const getSortIndicator = (key: string) => {
    if (!sortConfig || sortConfig.key !== key) return null;
    return sortConfig.direction === "asc" ? (
      <ChevronUp size={16} className="ml-1" />
    ) : (
      <ChevronDown size={16} className="ml-1" />
    );
  };

  // Pagination controls
  const totalPages = pagination ? Math.ceil(pagination.totalItems / pagination.pageSize) : 1;
  const startItem = pagination ? (pagination.currentPage - 1) * pagination.pageSize + 1 : 1;
  const endItem = pagination
    ? Math.min(pagination.currentPage * pagination.pageSize, pagination.totalItems)
    : displayData.length;

  return (
    <div className={`bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden ${className}`}>
      {/* Table Header with Controls */}
      {(searchable || bulkActions || filters.length > 0 || showColumnFilters) && (
        <div className="p-4 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-blue-50/30">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            {/* Search */}
            {searchable && (
              <div className="w-full sm:w-64">
                <Input
                  placeholder="Search in table..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  icon={<Search size={16} />}
                  clearable
                  inputSize="sm"
                />
              </div>
            )}

            {/* Bulk Actions */}
            {bulkActions && selectedRows.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-600">
                  {selectedRows.length} selected
                </span>
                {bulkActions}
              </div>
            )}

            {/* Filter Toggle */}
            {onFilter && (
              <Button
                variant="outline"
                size="sm"
                icon={<Filter size={16} />}
                onClick={() => setShowColumnFilters(!showColumnFilters)}
                className={filters.length > 0 ? "border-blue-300 bg-blue-50 text-blue-700" : ""}
              >
                Filters {filters.length > 0 && `(${filters.length})`}
              </Button>
            )}
          </div>

          {/* Column Filters */}
          {showColumnFilters && onFilter && (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {columns
                .filter((col) => col.filterable)
                .map((col) => (
                  <div key={String(col.key)}>
                    <label className="block text-xs font-medium text-slate-600 mb-1">
                      {col.header}
                    </label>
                    <input
                      type="text"
                      placeholder={`Filter ${col.header.toLowerCase()}...`}
                      className="w-full px-3 py-1.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-blue-500"
                      onChange={(e) => handleFilterChange(String(col.key), e.target.value)}
                    />
                  </div>
                ))}
            </div>
          )}
        </div>
      )}

      {/* Loading State */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600 mb-3" />
          <p className="text-slate-600 font-medium">Loading table data...</p>
        </div>
      ) : (
        <>
          {/* Table Container */}
          <div className="overflow-x-auto">
            <table className="w-full">
              {/* Table Header */}
              {showHeader && (
                <thead className="bg-gradient-to-r from-slate-100 to-slate-50 border-b border-slate-200">
                  <tr>
                    {/* Selection Column */}
                    {selectable && (
                      <th className="px-4 sm:px-6 py-4 text-left" style={{ width: "40px" }}>
                        <div className="flex items-center">
                          <input
                            type="checkbox"
                            className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                            checked={selectedRows.length === displayData.length && displayData.length > 0}
                            onChange={handleSelectAll}
                            disabled={displayData.length === 0}
                          />
                        </div>
                      </th>
                    )}

                    {/* Data Columns */}
                    {columns.map((column) => (
                      <th
                        key={String(column.key)}
                        className={`
                          px-4 sm:px-6 py-4 text-left text-sm font-semibold text-slate-700 bg-slate-50/50
                          ${column.sortable ? "cursor-pointer hover:bg-slate-200/50" : ""}
                          ${column.headerClassName || ""}
                        `}
                        style={{
                          width: column.width,
                          textAlign: column.align || "left",
                          minWidth: column.width,
                        }}
                        onClick={() => column.sortable && handleSort(String(column.key))}
                      >
                        <div
                          className={`flex items-center ${column.align === "center" ? "justify-center" : column.align === "right" ? "justify-end" : ""}`}
                        >
                          {column.header}
                          {column.sortable && getSortIndicator(String(column.key))}
                        </div>
                      </th>
                    ))}

                    {/* Actions Column */}
                    {actions && <th className="px-4 sm:px-6 py-4 text-right text-sm font-semibold text-slate-700 bg-slate-50/50">Actions</th>}
                  </tr>
                </thead>
              )}

              {/* Table Body */}
              <tbody className="divide-y divide-slate-200">
                {displayData.length === 0 ? (
                  <tr>
                    <td
                      colSpan={columns.length + (selectable ? 1 : 0) + (actions ? 1 : 0)}
                      className="px-4 sm:px-6 py-16 text-center"
                    >
                      <div className="flex flex-col items-center justify-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center mb-4">
                          <AlertCircle className="text-slate-400" size={24} />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-700 mb-2">
                          {emptyMessage}
                        </h3>
                        <p className="text-slate-500 max-w-md">
                          No data found matching your criteria. Try adjusting your search or filters.
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  displayData.map((row, index) => (
                    <tr
                      key={index}
                      className={`
                        transition-all duration-150
                        ${hoverable ? "hover:bg-blue-50/50 cursor-pointer" : ""}
                        ${striped && index % 2 === 0 ? "bg-slate-50/50" : "bg-white"}
                        ${onRowClick ? "hover:bg-blue-50/70" : ""}
                        ${rowClassName ? rowClassName(row, index) : ""}
                      `}
                      onClick={() => onRowClick?.(row)}
                    >
                      {/* Selection Cell */}
                      {selectable && (
                        <td className="px-4 sm:px-6 py-5">
                          <div className="flex items-center">
                            <input
                              type="checkbox"
                              className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                              checked={selectedRows.includes(row)}
                              onChange={(e) => {
                                e.stopPropagation();
                                handleSelectRow(row);
                              }}
                            />
                          </div>
                        </td>
                      )}

                      {/* Data Cells */}
                      {columns.map((column) => {
                        const value = row[column.key as keyof T];
                        return (
                          <td
                            key={String(column.key)}
                            className={`
                              px-4 sm:px-6 py-4 text-sm text-slate-800
                              ${compact ? "py-3" : "py-4"}
                              ${column.cellClassName || ""}
                            `}
                            style={{
                              textAlign: column.align || "left",
                            }}
                          >
                            <div
                              className={`
                                ${column.align === "center" ? "flex justify-center" : column.align === "right" ? "flex justify-end" : ""}
                              `}
                            >
                              {column.render
                                ? column.render(value, row)
                                : typeof value === "boolean"
                                ? value
                                  ? <Check className="text-emerald-500" size={18} />
                                  : <X className="text-slate-300" size={18} />
                                : String(value)}
                            </div>
                          </td>
                        );
                      })}

                      {/* Actions Cell */}
                      {actions && (
                        <td className="px-4 sm:px-6 py-4 text-right">
                          <div
                            className="flex items-center justify-end gap-1"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {actions(row)}
                          </div>
                        </td>
                      )}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          {(footer || pagination || selectedRows.length > 0) && (
            <div className="border-t border-slate-200 bg-slate-50/50">
              {/* Selection Summary */}
              {selectedRows.length > 0 && (
                <div className="px-4 sm:px-6 py-3 border-b border-slate-200">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">
                      {selectedRows.length} row{selectedRows.length !== 1 ? "s" : ""} selected
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setSelectedRows([]);
                        onSelectionChange?.([]);
                      }}
                    >
                      Clear selection
                    </Button>
                  </div>
                </div>
              )}

              {/* Pagination */}
              {pagination && displayData.length > 0 && (
                <div className="px-4 sm:px-6 py-4">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-sm text-slate-600">
                      Showing <span className="font-semibold">{startItem}</span> to{" "}
                      <span className="font-semibold">{endItem}</span> of{" "}
                      <span className="font-semibold">{pagination.totalItems}</span> results
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        icon={<ChevronLeft size={16} />}
                        onClick={() => pagination.onPageChange(pagination.currentPage - 1)}
                        disabled={pagination.currentPage === 1}
                      >
                        Previous
                      </Button>

                      <div className="flex items-center gap-1">
                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                          let pageNum;
                          if (totalPages <= 5) {
                            pageNum = i + 1;
                          } else if (pagination.currentPage <= 3) {
                            pageNum = i + 1;
                          } else if (pagination.currentPage >= totalPages - 2) {
                            pageNum = totalPages - 4 + i;
                          } else {
                            pageNum = pagination.currentPage - 2 + i;
                          }

                          return (
                            <button
                              key={pageNum}
                              onClick={() => pagination.onPageChange(pageNum)}
                              className={`
                                w-8 h-8 flex items-center justify-center text-sm rounded-lg
                                transition-colors
                                ${pagination.currentPage === pageNum
                                  ? "bg-blue-600 text-white font-semibold"
                                  : "text-slate-700 hover:bg-slate-200"
                                }
                              `}
                            >
                              {pageNum}
                            </button>
                          );
                        })}

                        {totalPages > 5 && (
                          <span className="px-2 text-slate-500">...</span>
                        )}
                      </div>

                      <Button
                        variant="outline"
                        size="sm"
                        icon={<ChevronRight size={16} />}
                        iconPosition="right"
                        onClick={() => pagination.onPageChange(pagination.currentPage + 1)}
                        disabled={pagination.currentPage === totalPages}
                      >
                        Next
                      </Button>
                    </div>

                    <div className="text-sm text-slate-600">
                      Page <span className="font-semibold">{pagination.currentPage}</span> of{" "}
                      <span className="font-semibold">{totalPages}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Custom Footer */}
              {footer}
            </div>
          )}
        </>
      )}
    </div>
  );
};

// Export additional components and hooks
export const TableActions = {
  View: ({ onClick }: { onClick: () => void }) => (
    <Button
      variant="ghost"
      size="sm"
      icon={<Eye size={16} />}
      onClick={onClick}
      className="hover:bg-blue-100 text-blue-600"
    >
      View
    </Button>
  ),
  Edit: ({ onClick }: { onClick: () => void }) => (
    <Button
      variant="ghost"
      size="sm"
      icon={<Edit2 size={16} />}
      onClick={onClick}
      className="hover:bg-emerald-100 text-emerald-600"
    >
      Edit
    </Button>
  ),
  Delete: ({ onClick }: { onClick: () => void }) => (
    <Button
      variant="ghost"
      size="sm"
      icon={<Trash2 size={16} />}
      onClick={onClick}
      className="hover:bg-rose-100 text-rose-600"
    >
      Delete
    </Button>
  ),
  More: ({ menu }: { menu: React.ReactNode }) => (
    <div className="relative group">
      <Button
        variant="ghost"
        size="sm"
        icon={<MoreVertical size={16} />}
        className="hover:bg-slate-100"
      >
        More
      </Button>
      <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-slate-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
        {menu}
      </div>
    </div>
  ),
};

// Export default Table component
export default Table;

/* ============================================================================
 * USAGE EXAMPLES
 * ============================================================================
 * 
 * 1. BASIC TABLE:
 *    ------------
 *    <Table
 *       columns={[
 *         { key: "name", header: "Name" },
 *         { key: "price", header: "Price" },
 *         { key: "category", header: "Category" },
 *       ]}
 *       data={menuItems}
 *     />
 * 
 * 2. WITH SORTING:
 *    -------------
 *    <Table
 *       columns={[
 *         { key: "name", header: "Name", sortable: true },
 *         { key: "price", header: "Price", sortable: true },
 *       ]}
 *       data={items}
 *       onSort={(sortConfig) => console.log("Sort by:", sortConfig)}
 *     />
 * 
 * 3. WITH PAGINATION:
 *    ----------------
 *    <Table
 *       columns={columns}
 *       data={currentPageData}
 *       pagination={{
 *         pageSize: 10,
 *         totalItems: 100,
 *         currentPage: 1,
 *         onPageChange: (page) => setCurrentPage(page),
 *       }}
 *     />
 * 
 * 4. WITH ROW SELECTION:
 *    -------------------
 *    <Table
 *       columns={columns}
 *       data={data}
 *       selectable
 *       onSelectionChange={(selected) => console.log("Selected:", selected)}
 *     />
 * 
 * 5. WITH CUSTOM RENDER:
 *    -------------------
 *    <Table
 *       columns={[
 *         { key: "name", header: "Name" },
 *         { 
 *           key: "price", 
 *           header: "Price", 
 *           render: (value) => `₹${value.toFixed(2)}` 
 *         },
 *         { 
 *           key: "status", 
 *           header: "Status",
 *           render: (value) => (
 *             <Badge variant={value ? "success" : "danger"}>
 *               {value ? "Available" : "Out of Stock"}
 *             </Badge>
 *           )
 *         },
 *       ]}
 *       data={items}
 *     />
 * 
 * 6. WITH ACTIONS:
 *    -------------
 *    <Table
 *       columns={columns}
 *       data={orders}
 *       actions={(row) => (
 *         <>
 *           <TableActions.View onClick={() => viewOrder(row)} />
 *           <TableActions.Edit onClick={() => editOrder(row)} />
 *           <TableActions.Delete onClick={() => deleteOrder(row)} />
 *         </>
 *       )}
 *     />
 * 
 * 7. WITH SEARCH:
 *    ------------
 *    <Table
 *       columns={columns}
 *       data={data}
 *       searchable
 *       onSearch={(query) => console.log("Search:", query)}
 *     />
 * 
 * 8. WITH FILTERS:
 *    -------------
 *    <Table
 *       columns={[
 *         { key: "name", header: "Name", filterable: true },
 *         { key: "category", header: "Category", filterable: true },
 *       ]}
 *       data={items}
 *       onFilter={(filters) => console.log("Filters:", filters)}
 *     />
 * 
 * 9. WITH BULK ACTIONS:
 *    ------------------
 *    <Table
 *       columns={columns}
 *       data={data}
 *       selectable
 *       bulkActions={
 *         <div className="flex gap-2">
 *           <Button variant="danger" size="sm">Delete Selected</Button>
 *           <Button variant="primary" size="sm">Export Selected</Button>
 *         </div>
 *       }
 *     />
 * 
 * 10. LOADING STATE:
 *     --------------
 *     <Table
 *        columns={columns}
 *        data={[]}
 *        loading={true}
 *        emptyMessage="Loading data..."
 *      />
 * 
 * 11. CUSTOM ROW STYLING:
 *     -------------------
 *     <Table
 *        columns={columns}
 *        data={orders}
 *        rowClassName={(row, index) => 
 *          row.status === "cancelled" ? "bg-rose-50/50" : ""
 *        }
 *      />
 * 
 * 12. COMPACT TABLE:
 *     --------------
 *     <Table
 *        columns={columns}
 *        data={data}
 *        compact
 *        striped={false}
 *      />
 * 
 * 13. WITHOUT HEADER:
 *     ---------------
 *     <Table
 *        columns={columns}
 *        data={data}
 *        showHeader={false}
 *      />
 * 
 * 14. WITH CUSTOM FOOTER:
 *     -------------------
 *     <Table
 *        columns={columns}
 *        data={data}
 *        footer={
 *          <div className="px-6 py-4 flex justify-between items-center">
 *            <Button variant="outline">Export CSV</Button>
 *            <Button variant="primary">Add New</Button>
 *          </div>
 *        }
 *      />
 * 
 * 15. COMPLEX EXAMPLE - ORDERS TABLE:
 *     -------------------------------
 *     const ordersColumns = [
 *       { 
 *         key: "orderId", 
 *         header: "Order ID", 
 *         sortable: true,
 *         render: (value) => <span className="font-mono font-bold">{value}</span>
 *       },
 *       { 
 *         key: "customer", 
 *         header: "Customer", 
 *         sortable: true 
 *       },
 *       { 
 *         key: "amount", 
 *         header: "Amount", 
 *         align: "right",
 *         render: (value) => <span className="font-bold">₹{value.toFixed(2)}</span>
 *       },
 *       { 
 *         key: "status", 
 *         header: "Status", 
 *         render: (value) => {
 *           const variants = {
 *             pending: "warning",
 *             completed: "success",
 *             cancelled: "danger",
 *           };
 *           return <Badge variant={variants[value] as any}>{value}</Badge>;
 *         }
 *       },
 *       { 
 *         key: "date", 
 *         header: "Date", 
 *         sortable: true,
 *         render: (value) => new Date(value).toLocaleDateString()
 *       },
 *     ];
 *     
 *     <Table
 *       columns={ordersColumns}
 *       data={orders}
 *       searchable
 *       selectable
 *       pagination={{
 *         pageSize: 10,
 *         totalItems: orders.length,
 *         currentPage: currentPage,
 *         onPageChange: setCurrentPage,
 *       }}
 *       actions={(row) => (
 *         <>
 *           <TableActions.View onClick={() => viewOrderDetails(row)} />
 *           <TableActions.More menu={
 *             <div className="py-2">
 *               <button className="w-full px-4 py-2 text-left hover:bg-slate-100">
 *                 Print Receipt
 *               </button>
 *               <button className="w-full px-4 py-2 text-left hover:bg-slate-100">
 *                 Send Invoice
 *               </button>
 *             </div>
 *           } />
 *         </>
 *       )}
 *       bulkActions={
 *         <div className="flex gap-2">
 *           <Button variant="outline" size="sm" icon={<Download size={16} />}>
 *             Export
 *           </Button>
 *         </div>
 *       }
 *     />
 * 
 * 16. COMPLEX EXAMPLE - INVENTORY TABLE:
 *     ----------------------------------
 *     const inventoryColumns = [
 *       { key: "sku", header: "SKU", width: "120px" },
 *       { key: "name", header: "Product Name", sortable: true },
 *       { 
 *         key: "stock", 
 *         header: "Stock", 
 *         align: "center",
 *         render: (value) => {
 *           if (value <= 0) return <Badge variant="danger">Out of Stock</Badge>;
 *           if (value <= 10) return <Badge variant="warning">Low: {value}</Badge>;
 *           return <Badge variant="success">In Stock: {value}</Badge>;
 *         }
 *       },
 *       { 
 *         key: "price", 
 *         header: "Price", 
 *         align: "right",
 *         render: (value) => `₹${value.toFixed(2)}`
 *       },
 *       { 
 *         key: "lastUpdated", 
 *         header: "Last Updated",
 *         render: (value) => formatDate(value)
 *       },
 *     ];
 *     
 *     <Table
 *       columns={inventoryColumns}
 *       data={inventoryItems}
 *       onRowClick={(item) => navigate(`/inventory/${item.id}`)}
 *       hoverable
 *       striped
 *     />
 * 
 * 17. COMPLEX EXAMPLE - CUSTOMERS TABLE:
 *     ----------------------------------
 *     const customersColumns = [
 *       { key: "id", header: "ID", width: "80px" },
 *       { key: "name", header: "Name", sortable: true },
 *       { key: "phone", header: "Phone", filterable: true },
 *       { key: "email", header: "Email", filterable: true },
 *       { 
 *         key: "totalOrders", 
 *         header: "Total Orders", 
 *         align: "center",
 *         sortable: true 
 *       },
 *       { 
 *         key: "totalSpent", 
 *         header: "Total Spent", 
 *         align: "right",
 *         sortable: true,
 *         render: (value) => `₹${value.toLocaleString()}`
 *       },
 *       { 
 *         key: "lastOrder", 
 *         header: "Last Order", 
 *         render: (value) => value ? formatDate(value) : "Never"
 *       },
 *     ];
 *     
 *     <Table
 *       columns={customersColumns}
 *       data={customers}
 *       searchable
 *       onSearch={handleSearchCustomers}
 *       pagination={customerPagination}
 *       actions={(row) => (
 *         <Button
 *           variant="outline"
 *           size="sm"
 *           onClick={() => viewCustomerDetails(row.id)}
 *         >
 *           View Details
 *         </Button>
 *       )}
 *     />
 * 
 * 18. RESPONSIVE TABLE:
 *     -----------------
 *     <div className="overflow-x-auto">
 *       <Table
 *         columns={columns}
 *         data={data}
 *         className="min-w-full"
 *       />
 *     </div>
 * 
 * ============================================================================
 * PROPS REFERENCE:
 * ============================================================================
 * 
 * columns: Column<T>[]
 *   - Array of column definitions
 *   - Required
 * 
 * data: T[]
 *   - Array of data objects
 *   - Required
 * 
 * loading?: boolean
 *   - Show loading state
 *   - Default: false
 * 
 * emptyMessage?: string
 *   - Message to display when no data
 *   - Default: "No data available"
 * 
 * onRowClick?: (row: T) => void
 *   - Callback when row is clicked
 * 
 * onSort?: (sortConfig: SortConfig) => void
 *   - Callback when sorting changes
 * 
 * onFilter?: (filterConfig: FilterConfig[]) => void
 *   - Callback when filters change
 * 
 * selectable?: boolean
 *   - Enable row selection
 *   - Default: false
 * 
 * onSelectionChange?: (selectedRows: T[]) => void
 *   - Callback when selection changes
 * 
 * pagination?: {
 *   pageSize: number;
 *   totalItems: number;
 *   currentPage: number;
 *   onPageChange: (page: number) => void;
 * }
 *   - Pagination configuration
 * 
 * actions?: (row: T) => React.ReactNode
 *   - Render function for action buttons
 * 
 * bulkActions?: React.ReactNode
 *   - Bulk action buttons component
 * 
 * searchable?: boolean
 *   - Enable search input
 *   - Default: false
 * 
 * onSearch?: (query: string) => void
 *   - Callback when search query changes
 * 
 * striped?: boolean
 *   - Alternate row colors
 *   - Default: true
 * 
 * hoverable?: boolean
 *   - Highlight row on hover
 *   - Default: true
 * 
 * compact?: boolean
 *   - Compact row padding
 *   - Default: false
 * 
 * className?: string
 *   - Additional CSS classes for table container
 * 
 * rowClassName?: (row: T, index: number) => string
 *   - Function to get custom row classes
 * 
 * showHeader?: boolean
 *   - Show/hide table header
 *   - Default: true
 * 
 * footer?: React.ReactNode
 *   - Custom footer content
 * 
 * ============================================================================
 * ACCESSIBILITY NOTES:
 * ============================================================================
 * 
 * 1. Keyboard navigation for sortable headers
 * 2. ARIA labels for sort indicators
 * 3. Screen reader announcements for selection changes
 * 4. Focus management for pagination
 * 5. Proper table semantics
 * 
 * ============================================================================
 * PERFORMANCE NOTES:
 * ============================================================================
 * 
 * 1. Virtualization recommended for large datasets
 * 2. Memoize column definitions and render functions
 * 3. Use pagination for large datasets
 * 4. Debounce search and filter callbacks
 * 5. Consider windowing for very large tables
 */