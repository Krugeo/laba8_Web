import { useLoaderData, Link, Outlet, useOutletContext } from "react-router-dom";
import { fetchContactById } from "../data/api";

export async function contactLoader({ params }) {
  const contact = await fetchContactById(params.contactId);
  return contact;
}

export default function ContactPage() {
  const contact = useLoaderData();

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", paddingTop: "20px" }}>

      <div style={{ display: "flex", alignItems: "center", gap: "30px", borderBottom: "1px solid #eee", paddingBottom: "30px", marginBottom: "30px" }}>
        <img 
          src={contact.picture.large} 
          alt={contact.name.first} 
          style={{ borderRadius: "12px", width: "128px", height: "128px", objectFit: "cover", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
        />
        <div>
          <h2 style={{ margin: "0 0 10px 0", textTransform: "uppercase", fontSize: "2rem" }}>
            {contact.name.first} {contact.name.last}
          </h2>
          <span style={{ background: "#eee", padding: "5px 10px", borderRadius: "20px", fontSize: "0.8rem", color: "#555" }}>
            ID: {contact.login.uuid}
          </span>
        </div>
      </div>
      
      <div style={{ marginBottom: "30px", fontSize: "1.1rem", lineHeight: "1.8" }}>
        <p><strong>Локація:</strong> {contact.location.city}, {contact.location.country}</p>
        <p><strong>Телефон:</strong> {contact.phone}</p>
        <p><strong>Email:</strong> {contact.email}</p>
      </div>
      
      <div style={{ display: "flex", gap: "15px", borderTop: "1px solid #eee", paddingTop: "20px" }}>
        <Link to="history" className="action-btn btn-outline">Архів подій</Link>
        <Link to="/contacts" className="action-btn btn-back">Назад</Link>
      </div>

      <div style={{ marginTop: "30px" }}>
        <Outlet context={contact} />
      </div>
    </div>
  );
}

export function ContactHistory() {
  const contact = useOutletContext();

  return (
    <div style={{ marginTop: "20px", padding: "20px", background: "#f8f9fa", borderRadius: "8px", border: "1px solid #dee2e6" }}>
      <h3 style={{ margin: "0 0 15px 0", fontSize: "1.1rem", color: "#333" }}>
        Лог активності
      </h3>
      
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {contact.history.map((item) => (
          <li key={item.id} style={{ 
              display: "flex", 
              justifyContent: "space-between", 
              padding: "10px 0", 
              borderBottom: "1px solid #eee",
              fontSize: "0.95rem"
          }}>
            <span style={{ color: "#666" }}>{item.date}</span>
            <span style={{ fontWeight: "500" }}>{item.action}</span>
            <span style={{ color: "#888", fontSize: "0.9rem" }}>{item.details}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}