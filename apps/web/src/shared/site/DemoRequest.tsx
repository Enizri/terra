import {
  createContext,
  useContext,
  useEffect,
  useId,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import "./demo-request.css";

const DemoRequestContext = createContext<() => void>(() => {});

/** Opens the demo request window. Mounted once from `DemoRequestProvider`. */
export function useRequestDemo() {
  return useContext(DemoRequestContext);
}

export function DemoRequestProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <DemoRequestContext.Provider value={() => setOpen(true)}>
      {children}
      {open ? <DemoRequestDialog onClose={() => setOpen(false)} /> : null}
    </DemoRequestContext.Provider>
  );
}

function DemoRequestDialog({ onClose }: { onClose: () => void }) {
  const titleId = useId();
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  return (
    <div
      className="sh-demo"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <form
        className="sh-demo__card"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onSubmit={submit}
      >
        <h2 id={titleId}>Request a demo</h2>
        {sent ? (
          <p className="sh-demo__sent">Request sent.</p>
        ) : (
          <>
            <label className="sh-demo__field">
              <span>Email</span>
              <input
                type="email"
                required
                autoFocus
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>
            <label className="sh-demo__field">
              <span>
                Company name <em>optional</em>
              </span>
              <input
                type="text"
                autoComplete="organization"
                value={company}
                onChange={(event) => setCompany(event.target.value)}
              />
            </label>
            <label className="sh-demo__field">
              <span className="sh-demo__sr">Message</span>
              <textarea
                rows={4}
                value={note}
                placeholder="Write something"
                onChange={(event) => setNote(event.target.value)}
              />
            </label>
            <div className="sh-demo__actions">
              <button type="submit">Send request</button>
            </div>
          </>
        )}
      </form>
    </div>
  );
}
