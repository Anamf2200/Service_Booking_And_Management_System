"use client"
import { useAddServiceMutation } from "@/app/serviceRedux/serviceApi";
import { useState } from "react";
import { useRouter } from "next/navigation";
import ProtectedPage from "@/app/protectedPage";

const AddServiceForm = () => {
  const router = useRouter();
  const [serviceData, { isLoading }] = useAddServiceMutation();
  const [formData, setformData] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    status: "active",
    benefits: "",
  });

  const handleService = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        benefits: formData.benefits.split(",").map((b) => b.trim()),
      };

      await serviceData(payload).unwrap();
      alert("Service generated successfully ✅");
      setformData({
        title: "",
        description: "",
        benefits: "",
        price: "",
        category: "",
        status: "active",
      });
      router.push("/serviceList");
    } catch (err) {
      console.error(err);
      alert("Something went wrong ❌");
    }
  };

  return (
    <ProtectedPage>
      <div className="max-w-2xl mx-auto p-8 bg-[#fdfbf9] shadow-lg rounded-2xl border border-[#e6d5c3]">
        <h2 className="text-3xl font-bold mb-6 text-center text-[#3b3a36]">
          Add New Service
        </h2>

        <form className="space-y-6" onSubmit={handleService}>
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-[#6b645c] mb-2">
              Title
            </label>
            <input
              value={formData.title}
              onChange={(e) => setformData({ ...formData, title: e.target.value })}
              type="text"
              placeholder="Enter service title"
              className="w-full border border-[#e6d5c3] rounded-lg p-3 bg-[#fdfbf9] focus:ring-2 focus:ring-[#c59a6d] focus:outline-none placeholder:text-[#a89984]"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-[#6b645c] mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setformData({ ...formData, description: e.target.value })}
              rows="4"
              placeholder="Enter service description"
              className="w-full border border-[#e6d5c3] rounded-lg p-3 bg-[#fdfbf9] focus:ring-2 focus:ring-[#c59a6d] focus:outline-none placeholder:text-[#a89984]"
            ></textarea>
          </div>

          {/* Price */}
          <div>
            <label className="block text-sm font-medium text-[#6b645c] mb-2">
              Price
            </label>
            <input
              value={formData.price}
              onChange={(e) => setformData({ ...formData, price: e.target.value })}
              type="text"
              placeholder="Enter service price"
              className="w-full border border-[#e6d5c3] rounded-lg p-3 bg-[#fdfbf9] focus:ring-2 focus:ring-[#c59a6d] focus:outline-none placeholder:text-[#a89984]"
            />
          </div>

          {/* Benefits */}
          <div>
            <label className="block text-sm font-medium text-[#6b645c] mb-2">
              Benefits (comma separated)
            </label>
            <input
              value={formData.benefits}
              onChange={(e) => setformData({ ...formData, benefits: e.target.value })}
              type="text"
              placeholder="e.g. Fast, Reliable, 24/7 Support"
              className="w-full border border-[#e6d5c3] rounded-lg p-3 bg-[#fdfbf9] focus:ring-2 focus:ring-[#c59a6d] focus:outline-none placeholder:text-[#a89984]"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-[#6b645c] mb-2">
              Category
            </label>
            <input
              value={formData.category}
              onChange={(e) => setformData({ ...formData, category: e.target.value })}
              type="text"
              placeholder="Enter service category"
              className="w-full border border-[#e6d5c3] rounded-lg p-3 bg-[#fdfbf9] focus:ring-2 focus:ring-[#c59a6d] focus:outline-none placeholder:text-[#a89984]"
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-[#6b645c] mb-2">
              Status
            </label>
            <select
              value={formData.status}
              onChange={(e) => setformData({ ...formData, status: e.target.value })}
              className="w-full border border-[#e6d5c3] rounded-lg p-3 bg-[#fdfbf9] focus:ring-2 focus:ring-[#c59a6d] focus:outline-none"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>

          {/* Submit */}
          <div className="text-center">
            <button
              type="submit"
              disabled={isLoading}
              className="bg-[#c59a6d] text-white px-6 py-3 rounded-lg font-medium shadow-md hover:bg-[#b68a5f] transition disabled:opacity-50"
            >
              {isLoading ? "Adding..." : "Add Service"}
            </button>
          </div>
        </form>
      </div>
    </ProtectedPage>
  );
};

export default AddServiceForm;
