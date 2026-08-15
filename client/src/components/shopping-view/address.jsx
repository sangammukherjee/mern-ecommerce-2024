import { useEffect, useState } from "react";
import CommonForm from "../common/form";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { addressFormControls } from "@/config";
import { useDispatch, useSelector } from "react-redux";
import {
  addNewAddress,
  deleteAddress,
  editaAddress,
  fetchAllAddresses,
} from "@/store/shop/address-slice";
import AddressCard from "./address-card";
import { useToast } from "../ui/use-toast";
import { Button } from "../ui/button";
import { Sparkles, MapPin } from "lucide-react";

const initialAddressFormData = {
  address: "",
  city: "",
  phone: "",
  pincode: "",
  notes: "",
};

function Address({ setCurrentSelectedAddress, selectedId, isDarkMode }) {
  const [formData, setFormData] = useState(initialAddressFormData);
  const [currentEditedId, setCurrentEditedId] = useState(null);
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { addressList } = useSelector((state) => state.shopAddress);
  const { toast } = useToast();

  function handleManageAddress(event) {
    if (event) event.preventDefault();

    if (addressList.length >= 3 && currentEditedId === null) {
      setFormData(initialAddressFormData);
      toast({
        title: "You can add max 3 addresses",
        variant: "destructive",
      });

      return;
    }

    currentEditedId !== null
      ? dispatch(
          editaAddress({
            userId: user?.id,
            addressId: currentEditedId,
            formData,
          })
        ).then((data) => {
          if (data?.payload?.success) {
            dispatch(fetchAllAddresses(user?.id)).then((res) => {
              if (res?.payload?.data?.length > 0) {
                const updated = res.payload.data.find(a => a._id === currentEditedId) || res.payload.data[0];
                setCurrentSelectedAddress(updated);
              }
            });
            setCurrentEditedId(null);
            setFormData(initialAddressFormData);
            toast({
              title: "Address updated & selected!",
            });
          }
        })
      : dispatch(
          addNewAddress({
            ...formData,
            userId: user?.id,
          })
        ).then((data) => {
          if (data?.payload?.success) {
            dispatch(fetchAllAddresses(user?.id)).then((res) => {
              if (res?.payload?.data?.length > 0) {
                const newAdded = res.payload.data[res.payload.data.length - 1];
                setCurrentSelectedAddress(newAdded);
              }
            });
            setFormData(initialAddressFormData);
            toast({
              title: "New address added & auto-selected! 📍",
            });
          }
        });
  }

  function handleQuickAutofillAddress() {
    const demoAddr = {
      address: "742 Evergreen Terrace, Suite 4B",
      city: "New York",
      phone: "+1 555-019-2834",
      pincode: "10001",
      notes: "Leave package at front reception counter",
    };
    
    setFormData(demoAddr);

    dispatch(
      addNewAddress({
        ...demoAddr,
        userId: user?.id,
      })
    ).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchAllAddresses(user?.id)).then((res) => {
          if (res?.payload?.data?.length > 0) {
            const latest = res.payload.data[res.payload.data.length - 1];
            setCurrentSelectedAddress(latest);
          }
        });
        setFormData(initialAddressFormData);
        toast({
          title: "Demo Address Created & Selected! 📍",
          description: "Your shipping address is ready for checkout.",
        });
      }
    });
  }

  function handleDeleteAddress(getCurrentAddress) {
    dispatch(
      deleteAddress({ userId: user?.id, addressId: getCurrentAddress._id })
    ).then((data) => {
      if (data?.payload?.success) {
        dispatch(fetchAllAddresses(user?.id)).then((res) => {
          if (res?.payload?.data?.length > 0) {
            setCurrentSelectedAddress(res.payload.data[0]);
          } else {
            setCurrentSelectedAddress(null);
          }
        });
        toast({
          title: "Address deleted successfully",
        });
      }
    });
  }

  function handleEditAddress(getCuurentAddress) {
    setCurrentEditedId(getCuurentAddress?._id);
    setFormData({
      ...formData,
      address: getCuurentAddress?.address,
      city: getCuurentAddress?.city,
      phone: getCuurentAddress?.phone,
      pincode: getCuurentAddress?.pincode,
      notes: getCuurentAddress?.notes,
    });
  }

  function isFormValid() {
    return Object.keys(formData)
      .map((key) => formData[key].trim() !== "")
      .every((item) => item);
  }

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchAllAddresses(user?.id)).then((data) => {
        if (data?.payload?.data && data.payload.data.length > 0) {
          if (!selectedId) {
            setCurrentSelectedAddress(data.payload.data[0]);
          }
        }
      });
    }
  }, [dispatch, user?.id]);

  return (
    <Card className={`border shadow-sm rounded-2xl transition-colors duration-300 ${
      isDarkMode ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-200/80 text-slate-900"
    }`}>
      
      {/* Saved Addresses Cards */}
      <div className="p-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-indigo-600" /> Saved Addresses ({addressList?.length || 0}/3)
          </span>

          <Button
            type="button"
            onClick={handleQuickAutofillAddress}
            variant="outline"
            className="text-[11px] font-bold rounded-xl px-3 py-1.5 h-auto bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200 dark:bg-indigo-950/80 dark:text-indigo-300 dark:border-indigo-800 flex items-center gap-1.5 transition-all shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            1-Click Auto-Fill Address
          </Button>
        </div>

        {addressList && addressList.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {addressList.map((singleAddressItem) => (
              <AddressCard
                key={singleAddressItem._id}
                selectedId={selectedId}
                handleDeleteAddress={handleDeleteAddress}
                addressInfo={singleAddressItem}
                handleEditAddress={handleEditAddress}
                setCurrentSelectedAddress={setCurrentSelectedAddress}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-6 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-950/40">
            <p className="text-xs font-bold text-slate-500 mb-2">No saved address found.</p>
            <Button
              type="button"
              onClick={handleQuickAutofillAddress}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-full px-5 py-2"
            >
              ⚡ Add Default Shipping Address in 1-Click
            </Button>
          </div>
        )}
      </div>

      {/* Add / Edit Address Form */}
      <CardHeader className="py-3 px-4">
        <CardTitle className="text-sm font-black text-slate-900 dark:text-white">
          {currentEditedId !== null ? "Edit Address" : "Add New Address"}
        </CardTitle>
      </CardHeader>

      <CardContent className="p-4 pt-0 space-y-3">
        <CommonForm
          formControls={addressFormControls}
          formData={formData}
          setFormData={setFormData}
          buttonText={currentEditedId !== null ? "Save Changes" : "Save Address"}
          onSubmit={handleManageAddress}
          isBtnDisabled={!isFormValid()}
        />
      </CardContent>
    </Card>
  );
}

export default Address;
