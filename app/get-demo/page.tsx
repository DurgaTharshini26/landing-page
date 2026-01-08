export default function GetDemoPage() {
  return (
    <main className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20 grid gap-16 lg:grid-cols-2">
        
        {/* LEFT CONTENT */}
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-gray-900">
            What can you expect in a demo?
          </h1>

          <ul className="mt-8 space-y-6 text-gray-700">
            {[
              "Eliminate identity-based attacks by removing phishable factors like passwords and codes",
              "Secure every device with instant access revocation and precise policies",
              "Simplify compliance with PCI DSS, GDPR, SOC 2, NIST, and FIDO2",
              "Deploy easily alongside your existing identity provider",
            ].map((item, index) => (
              <li key={index} className="flex gap-3">
                <span className="mt-1 h-5 w-5 rounded-full bg-[rgb(var(--color-primary))] text-white flex items-center justify-center text-xs">
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT FORM */}
        <div className="rounded-xl border border-gray-200 p-8 shadow-sm">
          <form className="space-y-4">
            <Input label="Work Email*" />
            <div className="grid grid-cols-2 gap-4">
              <Input label="First Name*" />
              <Input label="Last Name*" />
            </div>
            <Input label="Phone*" />
            <Input label="Company*" />
            <Input label="Number of Employees*" />
            <Input label="Job Title*" />

            <button
              type="submit"
              className="mt-4 w-full rounded-md bg-[rgb(var(--color-primary))] px-4 py-3 text-sm font-medium text-white hover:bg-[rgb(var(--color-primary-dark))]"
            >
              Request demo
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

function Input({ label }: { label: string }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        type="text"
        className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-[rgb(var(--color-primary))] focus:outline-none"
      />
    </div>
  );
}

