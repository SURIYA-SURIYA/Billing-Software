import React, { useState } from "react";
import AppLayout from "../components/layout/AppLayout";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import Select from "../components/common/Select";
import Badge from "../components/common/Badge";
import Modal from "../components/common/Modal";
import EmptyState from "../components/common/EmptyState";
import Table from "../components/common/Table";
import { mockCategories, mockMenuItems } from "../utils/mockData";
import { formatCurrency } from "../utils/numberUtils";
import { Plus, Edit2, Trash2, Search, Package, ChefHat, Coffee, Pizza, Check, X, Tag } from "lucide-react";

interface Category {
  id: number;
  name: string;
  description: string;
  isActive: boolean;
  sortOrder: number;
}

interface MenuItem {
  id: number;
  categoryId: number;
  categoryName?: string;
  name: string;
  price: number;
  isAvailable: boolean;
  skuCode?: string;
  sortOrder: number;
}

const MenuPage: React.FC = () => {
  const [categories] = useState<Category[]>(mockCategories);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(mockMenuItems);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    price: 0,
    categoryId: 1,
    skuCode: "",
    isAvailable: true,
  });

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = !selectedCategoryId || item.categoryId === selectedCategoryId;
    const matchesSearch = !searchQuery || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.skuCode && item.skuCode.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleAddItem = () => {
    if (!formData.name || formData.price <= 0) {
      alert("Please fill all required fields");
      return;
    }

    const newItem: MenuItem = {
      id: Math.max(...menuItems.map((i) => i.id)) + 1,
      categoryId: formData.categoryId,
      categoryName: categories.find((c) => c.id === formData.categoryId)?.name || "",
      name: formData.name,
      price: formData.price,
      skuCode: formData.skuCode || `SKU-${Date.now()}`,
      isAvailable: formData.isAvailable,
      sortOrder: 0,
    };

    setMenuItems([...menuItems, newItem]);
    setFormData({ name: "", price: 0, categoryId: 1, skuCode: "", isAvailable: true });
    setShowAddModal(false);
  };

  const handleEditItem = () => {
    if (!selectedItem || !formData.name || formData.price <= 0) return;

    const updatedItems = menuItems.map((item) =>
      item.id === selectedItem.id
        ? {
            ...item,
            ...formData,
            categoryName: categories.find((c) => c.id === formData.categoryId)?.name,
          }
        : item
    );

    setMenuItems(updatedItems);
    setSelectedItem(null);
    setShowEditModal(false);
    setFormData({ name: "", price: 0, categoryId: 1, skuCode: "", isAvailable: true });
  };

  const handleDeleteItem = (id: number) => {
    if (window.confirm("Are you sure you want to delete this menu item?")) {
      setMenuItems(menuItems.filter((item) => item.id !== id));
    }
  };

  const handleEditClick = (item: MenuItem) => {
    setSelectedItem(item);
    setFormData({
      name: item.name,
      price: item.price,
      categoryId: item.categoryId,
      skuCode: item.skuCode || "",
      isAvailable: item.isAvailable,
    });
    setShowEditModal(true);
  };

  const columns = [
    {
      key: "name",
      header: "Item Name",
      sortable: true,
      render: (value: string, row: MenuItem) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg flex items-center justify-center">
            {row.categoryId === 1 ? <ChefHat size={20} className="text-blue-600" /> :
             row.categoryId === 2 ? <Coffee size={20} className="text-emerald-600" /> :
             <Pizza size={20} className="text-amber-600" />}
          </div>
          <div>
            <p className="font-semibold text-slate-900">{value}</p>
            <p className="text-slate-500 text-sm">{row.skuCode}</p>
          </div>
        </div>
      ),
    },
    {
      key: "price",
      header: "Price",
      sortable: true,
      align: "right" as const,
      render: (value: number) => (
        <span className="font-bold text-slate-900">{formatCurrency(value)}</span>
      ),
    },
    {
      key: "categoryName",
      header: "Category",
      render: (value: string) => (
        <Badge variant="secondary" size="sm">
          {value}
        </Badge>
      ),
    },
    {
      key: "isAvailable",
      header: "Status",
      render: (value: boolean) => (
        <div className="flex items-center gap-2">
          {value ? (
            <Badge variant="success" size="sm" icon={<Check size={12} />}>
              Available
            </Badge>
          ) : (
            <Badge variant="danger" size="sm" icon={<X size={12} />}>
              Unavailable
            </Badge>
          )}
        </div>
      ),
    },
  ];

  return (
    <AppLayout title="Menu Management">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-2xl sm:text-2xl font-bold text-slate-900">Menu Management</h2>
            <p className="text-slate-600 text-sm mt-1">Manage your menu items and categories</p>
          </div>
          <Button
            variant="primary"
            size="sm"
            icon={<Plus size={16} />}
            onClick={() => setShowAddModal(true)}
            className="flex-shrink-0"
          >
            Add Item
          </Button>
        </div>

        {/* Filters */}
        <Card variant="elevated">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2">
              <Input
                placeholder="Search items..."
                icon={<Search size={16} />}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                clearable
                inputSize="md"
              />
            </div>
            <Select
              placeholder="Filter by category"
              options={[
                { value: "", label: "All Categories" },
                ...categories.map((cat) => ({ 
                  value: cat.id, 
                  label: cat.name,
                  icon: <Tag size={14} />
                }))
              ]}
              value={selectedCategoryId || ""}
              onChange={(value) => setSelectedCategoryId(value ? Number(value) : null)}
              clearable
              selectSize="md"
            />
          </div>

          {/* Category Tabs */}
          <div className="mt-3 flex gap-2 overflow-x-auto pb-2">
            <button
              onClick={() => setSelectedCategoryId(null)}
              className={`
                flex items-center gap-2 px-3 py-2 rounded-lg font-semibold whitespace-nowrap text-sm
                transition-colors
                ${selectedCategoryId === null
                  ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }
              `}
            >
              <Package size={16} />
              All ({menuItems.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategoryId(cat.id)}
                className={`
                  flex items-center gap-2 px-3 py-2 rounded-lg font-medium whitespace-nowrap text-sm
                  transition-colors
                  ${selectedCategoryId === cat.id
                    ? "bg-gradient-to-r from-cyan-600 to-emerald-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }
                `}
              >
                {cat.name} ({menuItems.filter(item => item.categoryId === cat.id).length})
              </button>
            ))}
          </div>
        </Card>

        {/* Menu Items Table */}
        <Card 
          title={`Menu Items (${filteredItems.length})`}
          variant="elevated"
          className="min-h-[400px]"
        >
          {filteredItems.length === 0 ? (
            <EmptyState
              icon="package"
              title="No menu items found"
              description="Try changing your search or filter criteria"
              action={{
                label: "Add New Item",
                onClick: () => setShowAddModal(true),
                icon: <Plus size={20} />,
              }}
            />
          ) : (
            <Table
              columns={columns}
              data={filteredItems}
              searchable={false}
              selectable
              hoverable
              striped
              pagination={{
                pageSize: 8,
                totalItems: filteredItems.length,
                currentPage: 1,
                onPageChange: () => {},
              }}
              actions={(row) => (
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={<Edit2 size={16} />}
                    onClick={() => handleEditClick(row)}
                    className="hover:bg-blue-100 text-blue-600"
                  >
                    Edit
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={<Trash2 size={16} />}
                    onClick={() => handleDeleteItem(row.id)}
                    className="hover:bg-rose-100 text-rose-600"
                  >
                    Delete
                  </Button>
                </div>
              )}
            />
          )}
        </Card>

        {/* Category Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {categories.map((cat) => {
            const itemsInCategory = menuItems.filter(item => item.categoryId === cat.id);
            const availableItems = itemsInCategory.filter(item => item.isAvailable);
            const totalValue = itemsInCategory.reduce((sum, item) => sum + item.price, 0);
            
            return (
              <Card key={cat.id} variant="glass" className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-600">{cat.name}</p>
                    <p className="text-2xl font-bold text-slate-900 mt-2">
                      {itemsInCategory.length} items
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="success" size="sm">
                        {availableItems.length} available
                      </Badge>
                      <span className="text-slate-500 text-sm">
                        {formatCurrency(totalValue)}
                      </span>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl flex items-center justify-center">
                    <ChefHat size={24} className="text-blue-600" />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Add Item Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Menu Item"
        size="lg"
        actions={[
          {
            label: "Cancel",
            onClick: () => setShowAddModal(false),
            variant: "outline",
          },
          {
            label: "Add Item",
            onClick: handleAddItem,
            variant: "primary",
            icon: <Plus size={18} />,
          },
        ]}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Item Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Chicken Biryani"
              required
            />
            <Input
              label="SKU Code"
              value={formData.skuCode}
              onChange={(e) => setFormData({ ...formData, skuCode: e.target.value })}
              placeholder="e.g., CBR-001"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Category"
              value={formData.categoryId}
              onChange={(value) => setFormData({ ...formData, categoryId: Number(value) })}
              options={categories.map(cat => ({ 
                value: cat.id, 
                label: cat.name 
              }))}
            />
            <Input
              label="Price (₹)"
              type="number"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
              placeholder="0.00"
              min="0"
              step="0.01"
              required
            />
          </div>
          
          <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
            <input
              type="checkbox"
              id="isAvailable"
              checked={formData.isAvailable}
              onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })}
              className="w-5 h-5 rounded border-slate-300 text-blue-600"
            />
            <label htmlFor="isAvailable" className="text-slate-700 font-medium">
              Item is available for ordering
            </label>
          </div>
        </div>
      </Modal>

      {/* Edit Item Modal */}
      <Modal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        title="Edit Menu Item"
        size="lg"
        actions={[
          {
            label: "Cancel",
            onClick: () => setShowEditModal(false),
            variant: "outline",
          },
          {
            label: "Save Changes",
            onClick: handleEditItem,
            variant: "primary",
            icon: <Check size={18} />,
          },
        ]}
      >
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Item Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Chicken Biryani"
              required
            />
            <Input
              label="SKU Code"
              value={formData.skuCode}
              onChange={(e) => setFormData({ ...formData, skuCode: e.target.value })}
              placeholder="e.g., CBR-001"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Category"
              value={formData.categoryId}
              onChange={(value) => setFormData({ ...formData, categoryId: Number(value) })}
              options={categories.map(cat => ({ 
                value: cat.id, 
                label: cat.name 
              }))}
            />
            <Input
              label="Price (₹)"
              type="number"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
              placeholder="0.00"
              min="0"
              step="0.01"
              required
            />
          </div>
          
          <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
            <input
              type="checkbox"
              id="editIsAvailable"
              checked={formData.isAvailable}
              onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })}
              className="w-5 h-5 rounded border-slate-300 text-blue-600"
            />
            <label htmlFor="editIsAvailable" className="text-slate-700 font-medium">
              Item is available for ordering
            </label>
          </div>
        </div>
      </Modal>
    </AppLayout>
  );
};

export default MenuPage;