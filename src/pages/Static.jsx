import { Link, useNavigate, useLoaderData, Form, useSubmit, useSearchParams } from "react-router-dom";
import { fetchContacts } from "../data/api";

export async function contactsListLoader({ request }) {
  const url = new URL(request.url);
  const q = url.searchParams.get("q"); 
  const contacts = await fetchContacts(q); 
  return { contacts };
}

function SearchForm() {
  const submit = useSubmit();

  const [searchParams] = useSearchParams();
  const q = searchParams.get("q");

  return (
    <Form id="search-form" role="search">
      <input
        id="q"
        name="q"
        defaultValue={q} 
        placeholder="Пошук за ім'ям..."
        type="search"
        onChange={(event) => {
          const isFirstSearch = q == null;
          submit(event.currentTarget.form, {
            replace: !isFirstSearch,
          });
        }}
        style={{
          padding: "10px 15px", borderRadius: "20px", border: "1px solid #ccc", minWidth: "250px"
        }}
      />
    </Form>
  );
}

export function Welcome() {
  return (
    <div style={{ maxWidth: "600px" }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
        Система керування базою абонентів
      </h1>
      <p style={{ fontSize: "1.2rem", color: "#666", lineHeight: "1.6" }}>
        Веб-застосунок для адміністрування контактних даних. Забезпечує структування інформації та логування історії викликів
      </p>
      <Link to="/contacts" className="btn-primary">Перейти до контактів</Link>
    </div>
  );
}

export function ContactsList() {
  const { contacts } = useLoaderData();

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "30px", flexWrap: "wrap", gap: "20px" }}>
        <h1>Контакти</h1>
        <SearchForm /> 
      </div>
      
      {contacts.length === 0 ? (
        <p style={{textAlign: "center", color: "#888"}}>Нікого не знайдено.</p>
      ) : (
        <div className="contacts-grid">
          {contacts.map((user) => (
            <Link key={user.login.uuid} to={`/contact/${user.login.uuid}`} className="contact-card-link">
              <div style={{display: "flex", alignItems: "center", gap: "15px"}}>
                <img 
                  src={user.picture.medium} 
                  alt={user.name.first} 
                  style={{borderRadius: "50%", width: "50px", height: "50px"}}
                />
                <div>
                  <div style={{ fontWeight: "600", fontSize: "1.1rem" }}>
                    {user.name.first} {user.name.last}
                  </div>
                  <div style={{ color: "#666", fontSize: "0.9rem" }}>{user.phone}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function AdminArea() {
  const navigate = useNavigate();
  return (
    <div style={{ maxWidth: "500px" }}>
      <h1>Адмін панель</h1>
      <p style={{ color: "#666", marginBottom: "30px" }}>Системні налаштування.</p>
      <div style={{ padding: "20px", border: "1px solid #ffcccb", borderRadius: "8px", background: "#fff5f5" }}>
          <h3 style={{ marginTop: 0, color: "#d32f2f" }}>Керування сесією</h3>
          <button 
            onClick={() => { if(window.confirm("Вийти?")) navigate("/"); }}
            style={{ padding: "10px 20px", background: "#d32f2f", color: "white", border: "none", borderRadius: "6px", cursor: "pointer" }}
          >
            Вийти
          </button>
      </div>
    </div>
  );
}