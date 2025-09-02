"use client";
import { useState, useEffect } from "react";
import { Pencil, Trash2, PlusCircle, LogOut } from "lucide-react";
import { useGetServiceQuery } from "../serviceRedux/serviceApi";
import { useGetUserProfileQuery } from "../authRedux/authApi";
import { useDeleteServiceMutation } from "../serviceRedux/serviceApi";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { logOut } from "../authRedux/authSlice";
import Link from "next/link";
import ProtectedPage from "../protectedPage";

const ServiceListComponent = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const [deleteService] = useDeleteServiceMutation();
  const token= useSelector((state)=>state.auth.token)


  const { data, isLoading, isError,
    refetch:refetchServices,
   } = useGetServiceQuery(undefined,{skip:!token});
  const { data: userData,
    refetch:refetchUser,


   } = useGetUserProfileQuery(undefined,{skip:!token});

   useEffect(() => {
  if (token) {
    refetchUser();
    refetchServices();
  }
}, [token, refetchUser, refetchServices]);
  const user = useSelector((state) => state.auth.user);
  const [searchTerm, setsearchTerm] = useState("");
  const [category, setCategory] = useState("All");

//   console.log("usedata",userData)
// console.log("servuces",data)


  const role = userData?.role?.toLowerCase().trim();
  let services = [];

 if (role === "serviceprovider") {
  services =
    data?.data?.filter(
      (d) => d.provider?._id?.toString() === userData?.id?.toString()
    ) || [];
} else if (role === "customer" || role === "admin") {
  services = data?.data || [];
}
console.log("Service Provider ID:", services);
console.log("Logged In User ID:", userData?.id);


  const categories = ["All", ...new Set(services.map((s) => s.category))];

  if (isLoading)
    return <p className="text-center text-gray-600">Loading services...</p>;
  if (isError)
    return <p className="text-center text-red-500">Error loading services</p>;

  const serviceFilter = services.filter((service) => {
    const matchService = service?.title
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchCategory =
      category === "All" || service.category === category;

    return matchService && matchCategory;
  });

  const handleLogout = () => {
      localStorage.removeItem("token");
    dispatch(logOut());
    router.push("/register");
  };

  const addServices = () => {
    router.push("/serviceList/addService");
  };

  const handleDelete = async (id) => {
    try {
      await deleteService(id).unwrap();
      alert("Service deleted successfully");
    } catch (err) {
      console.error(err);
      alert("Failed to delete service");
    }
  };

  const bookService = async () => {
    router.push("/bookingService/createBooking");
  };
  const viewBooking=async()=>{
    router.push("/bookingService");
  }

  return (
    <ProtectedPage>
      <div className="min-h-screen bg-[#fdfbf9] p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-[#3b3a36]">
              All Services
            </h1>
            <button
              className="flex items-center gap-2 bg-[#c59a6d] text-white py-2 px-4 rounded-xl hover:bg-[#b3885c] transition"
              onClick={handleLogout}
            >
              <LogOut size={18} /> Logout
            </button>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 items-center mb-8">
            <input
              type="text"
              placeholder="Search services..."
              value={searchTerm}
              onChange={(e) => setsearchTerm(e.target.value)}
              className="w-full md:w-1/3 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#c59a6d] bg-white"
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border border-gray-300 px-3 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c59a6d] bg-white"
            >
              {categories.map((cat, idx) => (
                <option key={idx} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            {(role === "serviceprovider" || role==="admin") && (
              <button
                className="flex items-center gap-2 bg-[#e6d5c3] text-[#3b3a36] py-2 px-4 rounded-xl hover:bg-[#d1bfa7] transition"
                onClick={addServices}
              >
                <PlusCircle size={18} /> Add Service
              </button>
            )}
          </div>

          {/* Book Service Button */}
          {(role === "customer" || role==="admin") && (
            <div className="mb-8">
              <button
                className="flex items-center gap-2 bg-[#c59a6d] text-white py-2 px-4  rounded-xl hover:bg-[#b3885c] transition"
                onClick={bookService}
              >
                <PlusCircle size={18} /> Book Your Service
              </button>

            
            </div>


 
          )}

          <button
                className="flex items-center gap-2 bg-[#c59a6d] text-white py-2 px-4 rounded-xl hover:bg-[#b3885c] transition mb-8 "
                onClick={viewBooking}
              >
                <PlusCircle size={18} /> View Your Bookings
              </button>

          {/* Services Grid */}
          {serviceFilter.length === 0 ? (
            <p className="text-gray-500">No services available</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {serviceFilter.map((service) => {
                const canEdit =
  role === "admin" ||
  (role === "serviceprovider" &&
    service?.provider?._id?.toString() === userData?.id?.toString());


                return (
                  <div
                    key={service._id}
                    className="bg-white shadow-md hover:shadow-xl transition rounded-2xl p-5 border border-[#e6d5c3]"
                  >
                    <h2 className="text-lg font-semibold text-[#3b3a36]">
                      {service.title}
                    </h2>
                    <p className="text-sm text-gray-600">
                      {service.description}
                    </p>

                    <p className="mt-2 text-sm text-gray-700">
                      <span className="font-medium">Price:</span>{" "}
                      {service.price}
                    </p>
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">Category:</span>{" "}
                      {service.category}
                    </p>
                    <p className="text-sm text-gray-700">
                      <span className="font-medium">Status:</span>{" "}
                      {service.status}
                    </p>

                    <ul className="list-disc pl-5 text-sm mt-2 text-gray-700">
                      {service.benefits?.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>

                    {/* Edit/Delete Buttons */}
                    {canEdit && (
                      <div className="flex gap-3 mt-4">
                        <Link
                          href={`serviceList/${service._id}/editService`}
                          className="flex items-center gap-1 px-3 py-1 bg-[#e6d5c3] text-[#3b3a36] rounded-lg hover:bg-[#d1bfa7] transition"
                        >
                          <Pencil size={16} /> Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(service._id)}
                          className="flex items-center gap-1 px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                        >
                          <Trash2 size={16} /> Delete
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </ProtectedPage>
  );
};

const ServiceList = dynamic(() => Promise.resolve(ServiceListComponent), {
  ssr: false,
});
export default ServiceList;
