import { useState } from "react";
import {
  UserRound,
  Bell,
  Shield,
  Palette,
  Save,
  Camera,
} from "lucide-react";

export default function Settings() {
  const [profile, setProfile] = useState({
    name: "Alex Morgan",
    email: "alex@nexora.com",
    role: "Administrator",
    company: "Nexora Studio",
  });

  const [notifications, setNotifications] = useState({
    orders: true,
    customers: true,
    reports: false,
    marketing: false,
  });

  const [appearance, setAppearance] = useState("light");
  const [saved, setSaved] = useState(false);

  const updateProfile = (key, value) => {
    setProfile((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const toggleNotification = (key) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
    setSaved(false);
  };

  const handleSave = () => {
    localStorage.setItem("nx-profile", JSON.stringify(profile));
    localStorage.setItem("nx-notifications", JSON.stringify(notifications));
    localStorage.setItem("nx-appearance", appearance);
    setSaved(true);
  };

  return (
    <div className="nx-page nx-settings-page">
      <div className="nx-page-heading">
        <div>
          <span className="nx-eyebrow">PREFERENCES</span>
          <h1>Settings</h1>
          <p>Manage your profile, preferences and notifications.</p>
        </div>

        <button
          className="nx-primary-button"
          type="button"
          onClick={handleSave}
        >
          <Save size={17} />
          Save Changes
        </button>
      </div>

      <div className="nx-settings-layout">
        <aside className="nx-settings-nav">
          <div className="nx-settings-nav-item active">
            <UserRound size={17} />
            <span>Profile</span>
          </div>

          <div className="nx-settings-nav-item">
            <Bell size={17} />
            <span>Notifications</span>
          </div>

          <div className="nx-settings-nav-item">
            <Palette size={17} />
            <span>Appearance</span>
          </div>

          <div className="nx-settings-nav-item">
            <Shield size={17} />
            <span>Security</span>
          </div>
        </aside>

        <div className="nx-settings-content">
          <section className="nx-panel nx-settings-section">
            <div className="nx-settings-section-heading">
              <div className="nx-settings-section-icon">
                <UserRound size={19} />
              </div>
              <div>
                <h2>Profile Information</h2>
                <p>Update your personal and account details.</p>
              </div>
            </div>

            <div className="nx-profile-upload">
              <div className="nx-profile-avatar">A</div>
              <div>
                <strong>Profile Avatar</strong>
                <span>Personalize your profile appearance.</span>
              </div>
              <button type="button" className="nx-avatar-upload-button">
                <Camera size={15} />
                Change
              </button>
            </div>

            <div className="nx-settings-form-grid">
              <label className="nx-settings-field">
                <span>Full Name</span>
                <input
                  value={profile.name}
                  onChange={(event) =>
                    updateProfile("name", event.target.value)
                  }
                />
              </label>

              <label className="nx-settings-field">
                <span>Email Address</span>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(event) =>
                    updateProfile("email", event.target.value)
                  }
                />
              </label>

              <label className="nx-settings-field">
                <span>Role</span>
                <input
                  value={profile.role}
                  onChange={(event) =>
                    updateProfile("role", event.target.value)
                  }
                />
              </label>

              <label className="nx-settings-field">
                <span>Company</span>
                <input
                  value={profile.company}
                  onChange={(event) =>
                    updateProfile("company", event.target.value)
                  }
                />
              </label>
            </div>
          </section>

          <section className="nx-panel nx-settings-section">
            <div className="nx-settings-section-heading">
              <div className="nx-settings-section-icon">
                <Bell size={19} />
              </div>
              <div>
                <h2>Notifications</h2>
                <p>Choose which notifications you want to receive.</p>
              </div>
            </div>

            {[
              {
                key: "orders",
                title: "Order Notifications",
                desc: "Updates about new orders and transactions.",
              },
              {
                key: "customers",
                title: "Customer Activity",
                desc: "Updates about customer registrations and activity.",
              },
              {
                key: "reports",
                title: "Weekly Reports",
                desc: "Receive weekly performance summaries.",
              },
              {
                key: "marketing",
                title: "Marketing Updates",
                desc: "Product updates and marketing announcements.",
              },
            ].map((item) => (
              <div className="nx-notification-row" key={item.key}>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.desc}</span>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={notifications[item.key]}
                  className={`nx-switch ${
                    notifications[item.key] ? "on" : ""
                  }`}
                  onClick={() => toggleNotification(item.key)}
                >
                  <span />
                </button>
              </div>
            ))}
          </section>

          <section className="nx-panel nx-settings-section">
            <div className="nx-settings-section-heading">
              <div className="nx-settings-section-icon">
                <Palette size={19} />
              </div>
              <div>
                <h2>Appearance</h2>
                <p>Customize your dashboard appearance.</p>
              </div>
            </div>

            <div className="nx-appearance-options">
              {[
                { value: "light", title: "Light", desc: "Clean and bright" },
                { value: "dark", title: "Dark", desc: "Dark interface" },
                { value: "system", title: "System", desc: "Follow device settings" },
              ].map((item) => (
                <button
                  type="button"
                  key={item.value}
                  className={`nx-appearance-option ${
                    appearance === item.value ? "selected" : ""
                  }`}
                  onClick={() => {
                    setAppearance(item.value);
                    setSaved(false);
                  }}
                >
                  <span className={`nx-appearance-preview ${item.value}`}>
                    <i />
                    <i />
                    <i />
                  </span>
                  <strong>{item.title}</strong>
                  <span>{item.desc}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="nx-panel nx-settings-section nx-security-section">
            <div className="nx-settings-section-heading">
              <div className="nx-settings-section-icon">
                <Shield size={19} />
              </div>
              <div>
                <h2>Security</h2>
                <p>Manage your account security.</p>
              </div>
            </div>

            <div className="nx-security-row">
              <div>
                <strong>Password</strong>
                <span>Last updated: Not available in demo</span>
              </div>
              <button type="button" className="nx-outline-button" disabled>
                Change Password
              </button>
            </div>

            <div className="nx-security-row">
              <div>
                <strong>Two-Factor Authentication</strong>
                <span>Additional security verification</span>
              </div>
              <span className="nx-demo-label">Demo only</span>
            </div>
          </section>

          {saved && (
            <div className="nx-settings-success">
              <span>✓</span>
              Settings saved successfully to this browser.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}