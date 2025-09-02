"use client";
import { useState, useEffect } from "react";
import { useGetServiceByIdQuery, useUpdateServiceMutation } from "@/app/serviceRedux/serviceApi";
import { useParams, useRouter } from "next/navigation";

const EditServiceForm = () => {
  const { servicesId } = useParams();
  const router = useRouter();

  const { data: serviceData, isLoading, isError } = useGetServiceByIdQuery(servicesId);
  const [update, { isLoading: updateLoading }] = useUpdateServiceMutation();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    status: "active",
    benefits: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await update({ servicesId, ...formData }).unwrap();
      alert("Service updated successfully");
      router.push("/serviceList");
    } catch (err) {
      alert("There was an error updating the service");
      console.error(err);
    }
  };

  useEffect(() => {
    if (serviceData?.data) {
      const s = serviceData.data;
      setFormData({
        title: s.title || "",
        description: s.description || "",
        price: s.price || "",
        category: s.category || "",
        status: s.status || "active",
        benefits: s.benefits ? s.benefits.join(", ") : "",
      });
    }
  }, [serviceData]);

  if (isLoading) return <p>Loading Service...</p>;
  if (isError || !serviceData) return <p>There was an error</p>;

  return (
    <div className="min-h-screen bg-[#fdfbf9] flex items-center justify-center px-6">
      <div className="max-w-2xl w-full bg-white shadow-md rounded-2xl p-8 border border-[#e6d5c3]">
        <h2 className="text-3xl font-bold mb-6 text-center text-[#3b3a36]">
          Edit Service ✨
        </h2>
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-[#3b3a36] mb-2">
              Title
            </label>
            <input
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              type="text"
              placeholder="Enter service title"
              className="w-full border border-[#e6d5c3] rounded-lg p-3 focus:ring-2 focus:ring-[#c59a6d] focus:outline-none"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-[#3b3a36] mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="4"
              placeholder="Enter service description"
              className="w-full border border-[#e6d5c3] rounded-lg p-3 focus:ring-2 focus:ring-[#c59a6d] focus:outline-none"
            ></textarea>
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-[#3b3a36] mb-2">
              Price
            </label>
            <input
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              type="text"
              placeholder="Enter service price"
              className="w-full border border-[#e6d5c3] rounded-lg p-3 focus:ring-2 focus:ring-[#c59a6d] focus:outline-none"
            />
          </div>

          {/* Benefits */}
          <div>
            <label className="block text-sm font-medium text-[#3b3a36] mb-2">
              Benefits (comma separated)
            </label>
            <input
              value={formData.benefits}
              onChange={(e) => setFormData({ ...formData, benefits: e.target.value })}
              type="text"
              placeholder="e.g. Fast, Reliable, 24/7 Support"
              className="w-full border border-[#e6d5c3] rounded-lg p-3 focus:ring-2 focus:ring-[#c59a6d] focus:outline-none"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-[#3b3a36] mb-2">
              Category
            </label>
            <input
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              type="text"
              placeholder="Enter service category"
              className="w-full border border-[#e6d5c3] rounded-lg p-3 focus:ring-2 focus:ring-[#c59a6d] focus:outline-none"
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-[#3b3a36] mb-2">
              Status
            </label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full border border-[#e6d5c3] rounded-lg p-3 focus:ring-2 focus:ring-[#c59a6d] focus:outline-none bg-white"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          {/* Submit */}
          <div className="text-center">
            <button
              type="submit"
              disabled={updateLoading}
              className="bg-[#c59a6d] text-white px-6 py-3 rounded-xl font-medium shadow-md hover:bg-[#b3885c] transition disabled:opacity-50"
            >
              {updateLoading ? "Updating..." : "Update Service"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditServiceForm;
