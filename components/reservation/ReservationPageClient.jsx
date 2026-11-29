// TODO(form-kapali): Rezervasyon formu geçici olarak kapalı. Açmak için bu satırı ve aşağıdaki <ReservationForm /> satırını geri aç.
// import ReservationForm from "@/components/reservation/ReservationForm";
import ReservationSidebar from "@/components/reservation/ReservationSidebar";

export default function ReservationPageClient({ company, galleryImage }) {
  return (
    <main className="min-h-screen bg-[var(--cream)] pt-10 pb-20">
      <div className="container-shell">
        <div className="mx-auto max-w-3xl">
          <ReservationSidebar company={company} galleryImage={galleryImage} />
          {/* <ReservationForm /> (geçici olarak kapalı) */}
        </div>
      </div>
    </main>
  );
}
