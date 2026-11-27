import Image from "next/image";
import KosherCertificate from "@assets/kosher.jpeg";
export default function Home() {
  return (
    <main>
      <div className="page page-narrow">
        <h1 className="page-title" style={{ color: "var(--cocoa)", marginBottom: "var(--s-2)" }}>
          תעודת כשרות
        </h1>
        <p style={{ marginBottom: "var(--s-6)", color: "var(--text-2)", fontSize: "var(--text-lg)" }}>
          כשר פרווה בהשגחת הרבנות הראשית ראשון לציון
        </p>
        <figure
          style={{
            padding: "var(--s-3)",
            background: "#fff",
            border: "var(--hairline)",
          }}
        >
          <Image
            src={KosherCertificate}
            alt={"תעודת כשרות"}
            sizes="(min-width: 640px) 40rem, 100vw"
            style={{ width: "100%", height: "auto" }}
          />
        </figure>
      </div>
    </main>
  );
}
