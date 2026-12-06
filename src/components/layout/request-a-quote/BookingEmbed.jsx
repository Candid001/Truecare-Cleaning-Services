const EMBED_URL =
    "https://app.scheduledrop.com/public/forms/11057?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJmb3JtX2lkcyI6WyIxMTA1NyJdLCJjbGllbnRfaWQiOjEyNDYsImlhdCI6MTc5NjM5MjE5NX0.4F35lSzmFOpcyaPxxsbXm9rYcN0e5xzANIKBN74CvU4";

function BookingEmbed() {
    return (
        <div className="rounded-2xl border border-border-grey bg-white shadow-sm overflow-hidden">
            <iframe
                src={EMBED_URL}
                title="Book a cleaning with TrueCare Cleaning Services"
                loading="lazy"
                allowFullScreen
                className="block w-full h-[900px] md:h-[820px] border-0"
            />
        </div>
    );
}

export default BookingEmbed;
