import BookingForm from "@/features/booking/components/BookingForm";
import ThreadDivider from "@/components/svg/ThreadDivider";
export default function BookPage() {
  return (
    <main className="px-4 py-12">
      <h1 className="text-center text-3xl font-bold text-rose-900">Book a Tailor</h1>
      <p className="text-center text-gray-600">Pick a service, choose a date, and we will call you to confirm.</p>
      <ThreadDivider />
      <BookingForm />
    </main>
  );
}
