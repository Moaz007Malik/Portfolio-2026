"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import ServiceForm from "@/components/admin/ServiceForm";

interface Service {
  id: number;
  slug: string;
  title: string;
  description: string;
  icon: string | null;
  features: string[];
  sortOrder: number;
}

function AdminServicesContent() {
  const searchParams = useSearchParams();
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Service | null>(null);
  const [showForm, setShowForm] = useState(searchParams.get("new") === "true");

  const fetchServices = async () => {
    try {
      const res = await fetch("/api/admin/services");
      const data = await res.json();
      setServices(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch services:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchServices();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this service?")) return;
    await fetch(`/api/admin/services?id=${id}`, { method: "DELETE" });
    void fetchServices();
  };

  const handleSave = () => {
    setShowForm(false);
    setEditing(null);
    void fetchServices();
  };

  if (showForm || editing) {
    return (
      <div>
        <button
          onClick={() => {
            setShowForm(false);
            setEditing(null);
          }}
          className="mb-6 flex items-center gap-2 text-zinc-400 hover:text-white"
        >
          ← Back to list
        </button>
        <ServiceForm
          service={editing || undefined}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditing(null);
          }}
        />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Services</h1>
        <button
          onClick={() => setShowForm(true)}
          className="rounded-lg bg-lime-400 px-4 py-2 font-semibold text-zinc-900 hover:bg-lime-300"
        >
          + Add Service
        </button>
      </div>

      {loading ? (
        <p className="text-zinc-400">Loading…</p>
      ) : services.length === 0 ? (
        <div className="py-12 text-center text-zinc-400">
          <p>No services yet. These show on /services.</p>
          <button onClick={() => setShowForm(true)} className="mt-4 text-lime-400 hover:underline">
            Add your first service
          </button>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
          <table className="w-full">
            <thead className="bg-zinc-800">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Order</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Title</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Slug</th>
                <th className="px-6 py-4 text-right text-sm font-medium text-zinc-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {services.map((service) => (
                <tr key={service.id} className="hover:bg-zinc-800/50">
                  <td className="px-6 py-4 text-zinc-400">{service.sortOrder}</td>
                  <td className="px-6 py-4 font-medium">
                    {service.icon ? `${service.icon} ` : ""}
                    {service.title}
                  </td>
                  <td className="px-6 py-4 text-zinc-400">{service.slug}</td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => setEditing(service)}
                      className="mr-3 text-lime-400 hover:underline"
                    >
                      Edit
                    </button>
                    <button onClick={() => void handleDelete(service.id)} className="text-red-400 hover:underline">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function AdminServicesPage() {
  return (
    <Suspense fallback={<div className="text-zinc-400">Loading…</div>}>
      <AdminServicesContent />
    </Suspense>
  );
}
