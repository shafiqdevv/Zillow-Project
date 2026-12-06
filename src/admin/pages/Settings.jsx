
import { useState } from "react";
import { Save } from "lucide-react";

function Settings() {
  const [settings, setSettings] = useState({
    siteName: "Zillow",
    email: "admin@example.com",
    phone: "+93 700 000 000",
    location: "Kabul, Afghanistan",
    description: "Find your dream property with us.",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Settings:", settings);
    alert("Settings saved successfully!");
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500";

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
        <p className="mt-1 text-gray-500">
          Manage your website information.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="max-w-3xl space-y-5 rounded-xl bg-white p-6 shadow-sm"
      >
        <div>
          <label className="mb-2 block text-sm font-medium">Website Name</label>
          <input
            name="siteName"
            value={settings.siteName}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Admin Email</label>
          <input
            type="email"
            name="email"
            value={settings.email}
            onChange={handleChange}
            className={inputClass}
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Phone Number</label>
          <input
            name="phone"
            value={settings.phone}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Location</label>
          <input
            name="location"
            value={settings.location}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">Description</label>
          <textarea
            name="description"
            value={settings.description}
            onChange={handleChange}
            rows="4"
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
        >
          <Save size={18} />
          Save Settings
        </button>
      </form>
    </div>
  );
}

export default Settings;
