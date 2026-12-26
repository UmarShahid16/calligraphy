
"use client";
import { useRouter } from "next/navigation";
import { CheckCircle2, X } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useCartStore } from "../../../store/cart-store";
import {
    ArrowLeft,
    ShieldCheck,
    CreditCard,
    Banknote,
    Landmark,
    ShoppingBag,
    LockKeyhole,
} from "lucide-react";

const BANK_DETAILS = {
    bankName: "Meezan Bank",
    accountTitle: "NOORE ART STUDIO",
    accountNumber: "01234567890123",
    iban: "PK00MEZN0000001234567890",
};

type PaymentMethod = "cod" | "bank" | "online";

export default function CheckoutPage() {
    const items = useCartStore((state) => state.items);
    const clearCart = useCartStore((state) => state.clearCart);

    const [orderTotal, setOrderTotal] = useState(0);

    const router = useRouter();

    const [showSuccess, setShowSuccess] = useState(false);
    const [createdOrderId, setCreatedOrderId] = useState("");

    const [paymentMethod, setPaymentMethod] =
        useState<PaymentMethod>("cod");

    const [form, setForm] = useState({
        fullName: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        postalCode: "",
    });

    const [errors, setErrors] = useState<Record<string, string>>({});

    const subtotal = items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const shipping = subtotal > 0 ? 250 : 0;
    const total = subtotal + shipping;

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

        setErrors((prev) => ({
            ...prev,
            [name]: "",
        }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();


         console.log("1. handleSubmit triggered");
    console.log("2. Payment Method:", paymentMethod);

        const newErrors: Record<string, string> = {};

        if (!form.fullName.trim()) {
            newErrors.fullName = "Full name is required";
        }

        if (!form.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            newErrors.email = "Enter a valid email address";
        }

        if (!form.phone.trim()) {
            newErrors.phone = "Phone number is required";
        } else if (!/^3\d{9}$/.test(form.phone)) {
            newErrors.phone = "Enter a valid 10-digit mobile number";
        }

        if (!form.address.trim()) {
            newErrors.address = "Address is required";
        }

        if (!form.city) {
            newErrors.city = "Please select your city";
        }

        console.log("3. Validation Errors:", newErrors);

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0){
             console.log("4. Validation failed");
            return;
        } 

        console.log("5. Validation passed");

        const orderId = `NOO-${Date.now().toString().slice(-8)}`;

        const order = {
            orderId,
            createdAt: new Date().toISOString(),
            customer: form,
            items,
            subtotal,
            shipping,
            total,
            paymentMethod,
            status:
                paymentMethod === "bank"
                    ? "Awaiting Bank Transfer"
                    : "Order placed",
            paymentStatus:
                paymentMethod === "bank"
                    ? "Pending Verification"
                    : "Pending",
            bankDetails:
                paymentMethod === "bank" ? BANK_DETAILS : null,
        };

        // First save order details for the Thank You page
        sessionStorage.setItem("noore-last-order", JSON.stringify(order));

        setOrderTotal(total);

        // Then empty the shopping cart
        clearCart();

        setCreatedOrderId(orderId);
        setShowSuccess(true);
    };

    return (
        <main className="min-h-screen bg-[#f5f1e8]">
            <div className="bg-[#171713]">
                <Navbar />

                <section className="px-6 pb-16 pt-36 text-center text-white">
                    <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#c3a16b]">
                        Almost Yours
                    </p>

                    <h1 className="font-editorial text-6xl md:text-7xl">
                        Checkout
                    </h1>

                    <p className="mt-4 text-sm text-white/50">
                        Complete your details and prepare to welcome timeless art into your space.
                    </p>
                </section>
            </div>

            <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">

                {items.length === 0 ? (
                    <div className="py-20 text-center">
                        <ShoppingBag
                            size={42}
                            strokeWidth={1}
                            className="mx-auto text-[#a17c45]"
                        />

                        <h2 className="mt-7 font-editorial text-4xl">
                            Your bag is empty
                        </h2>

                        <Link
                            href="/shop"
                            className="mt-8 inline-flex bg-[#171713] px-8 py-4 text-xs uppercase tracking-widest text-white hover:bg-[#a17c45]"
                        >
                            Explore Collection
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="mb-10">
                            <Link
                                href="/cart"
                                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#a17c45]"
                            >
                                <ArrowLeft size={15} />
                                Back to Shopping Bag
                            </Link>
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="grid gap-12 lg:grid-cols-[1fr_380px]"
                        >
                            {/* LEFT: CUSTOMER DETAILS */}
                            <div className="space-y-12">

                                {/* DELIVERY INFORMATION */}
                                <div>
                                    <div className="mb-8">
                                        <p className="mb-2 text-xs uppercase tracking-[0.3em] text-[#a17c45]">
                                            Step 01
                                        </p>

                                        <h2 className="font-editorial text-4xl">
                                            Delivery Information
                                        </h2>

                                        <p className="mt-3 text-sm text-[#777064]">
                                            Where should we deliver your selected artwork?
                                        </p>
                                    </div>

                                    <div className="grid gap-6 sm:grid-cols-2">

                                        <div className="sm:col-span-2">
                                            <label className="mb-2 block text-xs uppercase tracking-widest">
                                                Full Name *
                                            </label>

                                            <input
                                                name="fullName"
                                                value={form.fullName}
                                                onChange={handleChange}
                                                placeholder="Enter your full name"
                                                className="w-full border border-[#d9d0bf] bg-transparent px-4 py-4 text-sm outline-none focus:border-[#a17c45]"
                                            />

                                            {errors.fullName && (
                                                <p className="mt-2 text-xs text-red-700">
                                                    {errors.fullName}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-xs uppercase tracking-widest">
                                                Email Address *
                                            </label>

                                            <input
                                                type="email"
                                                name="email"
                                                value={form.email}
                                                onChange={handleChange}
                                                placeholder="you@example.com"
                                                className="w-full border border-[#d9d0bf] bg-transparent px-4 py-4 text-sm outline-none focus:border-[#a17c45]"
                                            />

                                            {errors.email && (
                                                <p className="mt-2 text-xs text-red-700">
                                                    {errors.email}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-xs uppercase tracking-widest">
                                                Phone Number *
                                            </label>

                                            <div className="flex w-full border border-[#d9d0bf] focus-within:border-[#a17c45]">
                                                <span className="flex items-center border-r border-[#d9d0bf] px-4 text-sm text-[#777064]">
                                                    +92
                                                </span>

                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    value={form.phone}
                                                    onChange={(e) => {
                                                        const digits = e.target.value.replace(/\D/g, "").slice(0, 10);

                                                        setForm((prev) => ({
                                                            ...prev,
                                                            phone: digits,
                                                        }));

                                                        setErrors((prev) => ({
                                                            ...prev,
                                                            phone: "",
                                                        }));
                                                    }}
                                                    placeholder="3001234567"
                                                    maxLength={10}
                                                    inputMode="numeric"
                                                    className="w-full bg-transparent px-4 py-4 text-sm outline-none"
                                                />
                                            </div>

                                            {errors.phone && (
                                                <p className="mt-2 text-xs text-red-700">
                                                    {errors.phone}
                                                </p>
                                            )}
                                        </div>

                                        <div className="sm:col-span-2">
                                            <label className="mb-2 block text-xs uppercase tracking-widest">
                                                Complete Delivery Address *
                                            </label>

                                            <textarea
                                                name="address"
                                                value={form.address}
                                                onChange={handleChange}
                                                rows={4}
                                                placeholder="House number, street, area..."
                                                className="w-full resize-none border border-[#d9d0bf] bg-transparent px-4 py-4 text-sm outline-none focus:border-[#a17c45]"
                                            />

                                            {errors.address && (
                                                <p className="mt-2 text-xs text-red-700">
                                                    {errors.address}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-xs uppercase tracking-widest">
                                                City *
                                            </label>

                                            <select
                                                name="city"
                                                value={form.city}
                                                onChange={handleChange}
                                                className="w-full border border-[#d9d0bf] bg-[#f5f1e8] px-4 py-4 text-sm outline-none focus:border-[#a17c45]"
                                            >
                                                <option value="">Select City</option>
                                                <option value="Karachi">Karachi</option>
                                                <option value="Lahore">Lahore</option>
                                                <option value="Islamabad">Islamabad</option>
                                                <option value="Rawalpindi">Rawalpindi</option>
                                                <option value="Faisalabad">Faisalabad</option>
                                                <option value="Multan">Multan</option>
                                                <option value="Peshawar">Peshawar</option>
                                                <option value="Quetta">Quetta</option>
                                                <option value="Hyderabad">Hyderabad</option>
                                                <option value="Other">Other</option>
                                            </select>

                                            {errors.city && (
                                                <p className="mt-2 text-xs text-red-700">
                                                    {errors.city}
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-xs uppercase tracking-widest">
                                                Postal Code
                                            </label>

                                            <input
                                                name="postalCode"
                                                value={form.postalCode}
                                                onChange={handleChange}
                                                placeholder="Postal code"
                                                className="w-full border border-[#d9d0bf] bg-transparent px-4 py-4 text-sm outline-none focus:border-[#a17c45]"
                                            />
                                        </div>

                                    </div>
                                </div>

                                {/* PAYMENT METHOD */}
                                <div>
                                    <div className="mb-8">
                                        <p className="mb-2 text-xs uppercase tracking-[0.3em] text-[#a17c45]">
                                            Step 02
                                        </p>

                                        <h2 className="font-editorial text-4xl">
                                            Payment Method
                                        </h2>

                                        <p className="mt-3 text-sm text-[#777064]">
                                            Choose how you would like to pay for your order.
                                        </p>
                                    </div>

                                    <div className="space-y-4">

                                        {/* COD */}
                                        <label
                                            className={`flex cursor-pointer items-center gap-4 border p-5 transition ${paymentMethod === "cod"
                                                ? "border-[#a17c45] bg-[#eee8dc]"
                                                : "border-[#d9d0bf] hover:border-[#a17c45]"
                                                }`}
                                        >
                                            <input
                                                type="radio"
                                                name="payment"
                                                checked={paymentMethod === "cod"}
                                                onChange={() => setPaymentMethod("cod")}
                                                className="accent-[#a17c45]"
                                            />

                                            <Banknote size={23} className="text-[#a17c45]" />

                                            <div className="flex-1">
                                                <p className="text-sm font-medium">
                                                    Cash on Delivery
                                                </p>

                                                <p className="mt-1 text-xs text-[#777064]">
                                                    Pay when your artwork arrives.
                                                </p>
                                            </div>
                                        </label>

                                        {/* BANK TRANSFER */}
                                        <label
                                            className={`flex cursor-pointer items-center gap-4 border p-5 transition ${paymentMethod === "bank"
                                                ? "border-[#a17c45] bg-[#eee8dc]"
                                                : "border-[#d9d0bf] hover:border-[#a17c45]"
                                                }`}
                                        >
                                            <input
                                                type="radio"
                                                name="payment"
                                                checked={paymentMethod === "bank"}
                                                onChange={() => setPaymentMethod("bank")}
                                                className="accent-[#a17c45]"
                                            />

                                            <Landmark size={23} className="text-[#a17c45]" />

                                            <div className="flex-1">
                                                <p className="text-sm font-medium">
                                                    Bank Transfer
                                                </p>

                                                <p className="mt-1 text-xs text-[#777064]">
                                                    Transfer payment to our bank account.
                                                </p>
                                            </div>
                                        </label>

                                        {/* ONLINE PAYMENT */}
                                        <label
                                            className={`flex cursor-pointer items-center gap-4 border p-5 transition ${paymentMethod === "online"
                                                ? "border-[#a17c45] bg-[#eee8dc]"
                                                : "border-[#d9d0bf] hover:border-[#a17c45]"
                                                }`}
                                        >
                                            <input
                                                type="radio"
                                                name="payment"
                                                checked={paymentMethod === "online"}
                                                onChange={() => setPaymentMethod("online")}
                                                className="accent-[#a17c45]"
                                            />

                                            <CreditCard size={23} className="text-[#a17c45]" />

                                            <div className="flex-1">
                                                <p className="text-sm font-medium">
                                                    Online Payment
                                                </p>

                                                <p className="mt-1 text-xs text-[#777064]">
                                                    Debit / Credit Card through secure payment gateway.
                                                </p>
                                            </div>
                                        </label>

                                    </div>

                                    {paymentMethod === "online" && (
                                        <div className="mt-5 border border-[#d9d0bf] bg-[#eee8dc] p-5">
                                            <div className="flex items-center gap-3">
                                                <LockKeyhole size={20} className="text-[#a17c45]" />

                                                <p className="text-sm font-medium">
                                                    Secure Online Payment
                                                </p>
                                            </div>

                                            <p className="mt-3 text-xs leading-6 text-[#777064]">
                                                You will be redirected to our secure payment gateway
                                                once online payment integration is configured.
                                            </p>

                                            <div className="mt-4 flex items-center gap-3 text-xs text-[#777064]">
                                                <CreditCard size={17} />
                                                Debit & Credit Cards
                                            </div>
                                        </div>
                                    )}

                                    {paymentMethod === "bank" && (
                                        <div className="mt-5 border border-[#d9d0bf] bg-[#eee8dc] p-5">
                                            <p className="text-sm font-medium">
                                                Bank Transfer Instructions
                                            </p>

                                            <p className="mt-3 text-xs leading-6 text-[#777064]">
                                                Bank account details will be provided by the store
                                                after your order is submitted.
                                            </p>
                                        </div>
                                    )}
                                </div>

                            </div>

                            {/* RIGHT: ORDER SUMMARY */}
                            <aside className="h-fit border border-[#d9d0bf] bg-[#eee8dc] p-7 lg:sticky lg:top-8">

                                <h2 className="font-editorial text-3xl">
                                    Your Order
                                </h2>

                                <div className="my-7 space-y-5 border-b border-[#d9d0bf] pb-6">

                                    {items.map((item) => (
                                        <div
                                            key={item.id}
                                            className="flex items-start justify-between gap-4"
                                        >
                                            <div className="flex-1">
                                                <p className="text-sm">
                                                    {item.name}
                                                </p>

                                                <p className="mt-1 text-xs text-[#777064]">
                                                    Qty: {item.quantity}
                                                </p>
                                            </div>

                                            <p className="whitespace-nowrap text-sm">
                                                Rs. {(item.price * item.quantity).toLocaleString("en-PK")}
                                            </p>
                                        </div>
                                    ))}

                                </div>

                                <div className="space-y-4 text-sm">

                                    <div className="flex justify-between">
                                        <span className="text-[#777064]">
                                            Subtotal
                                        </span>

                                        <span>
                                            Rs. {subtotal.toLocaleString("en-PK")}
                                        </span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-[#777064]">
                                            Shipping
                                        </span>

                                        <span>
                                            Rs. {shipping.toLocaleString("en-PK")}
                                        </span>
                                    </div>

                                </div>

                                <div className="mt-6 flex items-center justify-between border-t border-[#d9d0bf] pt-6">
                                    <span className="font-editorial text-2xl">
                                        Total
                                    </span>

                                    <span className="text-lg font-medium">
                                        Rs. {total.toLocaleString("en-PK")}
                                    </span>
                                </div>

                                <button
                                    type="submit"
                                    className="mt-8 flex w-full cursor-pointer items-center justify-center gap-3 bg-[#171713] px-6 py-4 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-[#c3a16b] hover:text-[#171713]"
                                >
                                    {paymentMethod === "online"
                                        ? "Continue to Payment"
                                        : "Place Order"}
                                </button>

                                <div className="mt-5 flex items-center justify-center gap-2 text-xs text-[#777064]">
                                    <ShieldCheck size={16} />
                                    Secure Checkout
                                </div>

                                <p className="mt-4 text-center text-[10px] leading-5 text-[#777064]">
                                    Your personal information is used only for order processing.
                                </p>

                            </aside>

                        </form>
                    </>
                )}

            </section>

            <Footer />

            {showSuccess && (
                <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/70 px-4 py-6 backdrop-blur-sm sm:items-center">
                    <div className="relative my-auto max-h-[calc(100dvh-3rem)] w-full max-w-md overflow-y-auto bg-[#f5f1e8] px-7 py-10 text-center shadow-2xl overscroll-contain sm:px-10">

                        <button
                            type="button"
                            onClick={() => setShowSuccess(false)}
                            aria-label="Close confirmation"
                            className="absolute right-5 top-5 text-[#777064] transition hover:text-black"
                        >
                            <X size={20} />
                        </button>

                        <h2 className="mt-4 font-editorial text-4xl text-[#171713]">
                            Order Received!
                        </h2>

                        <p className="mx-auto mt-4 max-w-xs text-sm leading-7 text-[#777064]">
                            Thank you for choosing NOORÉ. Your order has been successfully
                            submitted. We look forward to delivering your artwork.
                        </p>

                        <div className="mt-7 border-y border-[#d9d0bf] py-5">
                            <p className="text-[10px] uppercase tracking-[0.2em] text-[#777064]">
                                Your Order Number
                            </p>

                            <p className="mt-2 text-lg tracking-widest text-[#171713]">
                                {createdOrderId}
                            </p>
                        </div>


                        {paymentMethod === "bank" && (
                            <div className="mt-6 border border-[#d9d0bf] bg-[#eee8dc] p-5 text-left">

                                <div className="mb-4">
                                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#a17c45]">
                                        Payment Instructions
                                    </p>

                                    <h3 className="mt-2 font-editorial text-2xl text-[#171713]">
                                        Complete Your Bank Transfer
                                    </h3>

                                    <p className="mt-2 text-xs leading-6 text-[#777064]">
                                        Please transfer the total amount using the bank details below.
                                        Include your order number as the payment reference.
                                    </p>
                                </div>

                                <div className="space-y-4 border-t border-[#d9d0bf] pt-4 text-xs">

                                    <div>
                                        <p className="text-[#777064]">Bank Name</p>
                                        <p className="mt-1 font-medium text-[#171713]">
                                            {BANK_DETAILS.bankName}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-[#777064]">Account Title</p>
                                        <p className="mt-1 font-medium text-[#171713]">
                                            {BANK_DETAILS.accountTitle}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-[#777064]">Account Number</p>
                                        <p className="mt-1 break-all font-medium tracking-wider text-[#171713]">
                                            {BANK_DETAILS.accountNumber}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-[#777064]">IBAN</p>
                                        <p className="mt-1 break-all font-medium tracking-wider text-[#171713]">
                                            {BANK_DETAILS.iban}
                                        </p>
                                    </div>

                                    <div className="border-t border-[#d9d0bf] pt-4">
                                        <p className="text-[#777064]">Amount to Transfer</p>
                                        <p className="mt-1 text-lg font-medium text-[#a17c45]">
                                            Rs. {orderTotal.toLocaleString("en-PK")}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-[#777064]">Payment Reference</p>
                                        <p className="mt-1 font-medium text-[#171713]">
                                            {createdOrderId}
                                        </p>
                                    </div>

                                </div>

                                <p className="mt-4 border-t border-[#d9d0bf] pt-4 text-[11px] leading-5 text-[#777064]">
                                    Your order will remain pending until the bank transfer is received
                                    and verified by our team.
                                </p>

                            </div>
                        )}


                        <button
                            type="button"
                            onClick={() => router.push("/thank-you")}
                            className="cursor-pointer mt-7 w-full bg-[#171713] px-6 py-4 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-[#c3a16b] hover:text-[#171713]"
                        >
                            {paymentMethod === "bank"
                                ? "View Order & Payment Details"
                                : "View Order Confirmation"}
                        </button>

                        <p className="mt-5 text-[10px] tracking-wide text-[#777064]">
                            Thank you for making NOORÉ part of your space.
                        </p>
                    </div>
                </div>
            )}

        </main>
    );
}
