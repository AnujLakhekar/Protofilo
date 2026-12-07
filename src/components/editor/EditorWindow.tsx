import React, { useEffect, useState } from "react";
import {
  Lock,
  Save,
  Plus,
  Trash2,
  X,
  CheckCircle2,
  AlertCircle,
  KeyRound,
} from "lucide-react";

import { useLoading } from "../../provider/Loading_context";
import { updatePortfolio, updateServices } from "../../lib/portfolioService";
import type { PortfolioData } from "../../types/portfolio";
import type { ServiceItem } from "../../lib/getService";
import fallbackUser from "../../dummy/user.json";

type TabKey =
  | "personal"
  | "about"
  | "skills"
  | "projects"
  | "services"
  | "education"
  | "hackathons"
  | "contact";

const TABS: { key: TabKey; label: string }[] = [
  { key: "personal", label: "Personal" },
  { key: "about", label: "About" },
  { key: "skills", label: "Skills" },
  { key: "projects", label: "Projects" },
  { key: "services", label: "Services" },
  { key: "education", label: "Education" },
  { key: "hackathons", label: "Hackathons" },
  { key: "contact", label: "Contact" },
];

const SESSION_KEY = "portfolio_editor_unlocked";

export default function EditorWindow({ onClose }: { onClose?: () => void }) {
  const { user, services } = useLoading();

  const [unlocked, setUnlocked] = useState<boolean>(
    () => sessionStorage.getItem(SESSION_KEY) === "true"
  );
  const [passkeyInput, setPasskeyInput] = useState("");
  const [authError, setAuthError] = useState("");

  const [activeTab, setActiveTab] = useState<TabKey>("personal");
  const [formData, setFormData] = useState<PortfolioData>(
    () => structuredClone(user ?? fallbackUser)
  );
  const [servicesData, setServicesData] = useState<ServiceItem[]>(
    () => structuredClone(services ?? [])
  );
  const [newSkill, setNewSkill] = useState("");

  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  useEffect(() => {
    if (user) setFormData(structuredClone(user));
  }, [user]);

  useEffect(() => {
    if (services) setServicesData(structuredClone(services));
  }, [services]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const expectedKey = import.meta.env.VITE_EDITOR_PASSKEY;

    if (!expectedKey) {
      setAuthError("VITE_EDITOR_PASSKEY is not configured in .env");
      return;
    }

    if (passkeyInput === expectedKey) {
      sessionStorage.setItem(SESSION_KEY, "true");
      setUnlocked(true);
      setAuthError("");
      setPasskeyInput("");
    } else {
      setAuthError("Invalid passkey.");
    }
  };

  const handleLock = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setUnlocked(false);
  };

  const handleSave = async () => {
    setSaving(true);
    setStatus(null);
    try {
      await Promise.all([
        updatePortfolio(formData),
        updateServices(servicesData),
      ]);
      setStatus({
        type: "success",
        message: "Saved to Firestore! Refresh to see live updates.",
      });
    } catch (err) {
      setStatus({
        type: "error",
        message:
          err instanceof Error
            ? err.message
            : "Failed to save. Check Firestore write rules.",
      });
    } finally {
      setSaving(false);
    }
  };

  /* -------------------- PASSKEY LOCK SCREEN -------------------- */
  if (!unlocked) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 text-white backdrop-blur-md">
        <div className="w-full max-w-md border border-white/15 bg-neutral-950 p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <KeyRound className="h-5 w-5 text-neutral-300" />
              <h2 className="text-lg font-semibold tracking-tight">
                Portfolio Editor
              </h2>
            </div>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="p-1 text-neutral-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>

          <p className="mb-5 text-sm text-neutral-400">
            Enter your editor passkey to modify portfolio content in Firestore.
          </p>

          <form onSubmit={handleUnlock} className="space-y-4">
            <input
              type="password"
              value={passkeyInput}
              onChange={(e) => setPasskeyInput(e.target.value)}
              placeholder="Enter Pass"
              autoFocus
              className="w-full border border-white/15 bg-black px-3.5 py-2.5 text-sm text-white outline-none focus:border-white"
            />

            {authError && (
              <p className="flex items-center gap-1.5 text-xs text-red-400">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{authError}</span>
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-white py-2.5 text-xs font-semibold tracking-wider text-black uppercase transition-opacity hover:opacity-90"
            >
              Unlock Editor
            </button>
          </form>
        </div>
      </div>
    );
  }

  /* -------------------- AUTHENTICATED EDITOR -------------------- */
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black text-white">
      {/* Top Bar */}
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 bg-neutral-950 px-5 py-4 md:px-8">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs tracking-widest text-neutral-400 uppercase">
            CMS // EDITOR
          </span>
          <span className="hidden text-neutral-600 sm:inline">|</span>
          <span className="hidden text-sm font-medium text-white sm:inline">
            {formData.personal.name}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleLock}
            className="inline-flex items-center gap-1.5 border border-white/15 px-3 py-2 text-xs text-neutral-300 transition-colors hover:border-white/40 hover:text-white"
          >
            <Lock className="h-3.5 w-3.5" />
            <span>Lock</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-1.5 bg-white px-4 py-2 text-xs font-semibold tracking-wider text-black uppercase transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{saving ? "Saving..." : "Save Changes"}</span>
          </button>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Editor"
              className="ml-1 border border-white/15 p-2 text-neutral-300 hover:border-white/40 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </header>

      {/* Save Banner */}
      {status && (
        <div
          className={`flex items-center justify-between px-6 py-2.5 text-xs ${
            status.type === "success"
              ? "bg-emerald-950/90 text-emerald-200 border-b border-emerald-500/30"
              : "bg-red-950/90 text-red-200 border-b border-red-500/30"
          }`}
        >
          <span className="flex items-center gap-2">
            {status.type === "success" ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <AlertCircle className="h-4 w-4" />
            )}
            {status.message}
          </span>
          <button onClick={() => setStatus(null)} className="opacity-70 hover:opacity-100">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Section Tabs */}
      <nav className="flex gap-1 overflow-x-auto border-b border-white/10 bg-neutral-950/60 px-5 md:px-8">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`border-b-2 px-4 py-3 text-xs font-medium tracking-wider uppercase whitespace-nowrap transition-colors ${
              activeTab === tab.key
                ? "border-white text-white"
                : "border-transparent text-neutral-400 hover:text-neutral-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Scrollable Form Body */}
      <div className="flex-1 overflow-y-auto px-5 py-8 md:px-8">
        <div className="mx-auto max-w-4xl space-y-6">
          {/* PERSONAL */}
          {activeTab === "personal" && (
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Full Name"
                value={formData.personal.name}
                onChange={(v) =>
                  setFormData({
                    ...formData,
                    personal: { ...formData.personal, name: v },
                  })
                }
              />
              <Field
                label="Nickname (Hero Display)"
                value={formData.personal.nickname}
                onChange={(v) =>
                  setFormData({
                    ...formData,
                    personal: { ...formData.personal, nickname: v },
                  })
                }
              />
              <Field
                label="Job Title"
                value={formData.personal.jobTitle}
                onChange={(v) =>
                  setFormData({
                    ...formData,
                    personal: { ...formData.personal, jobTitle: v },
                  })
                }
              />
              <Field
                label="Website / Resume URL"
                value={formData.personal.url}
                onChange={(v) =>
                  setFormData({
                    ...formData,
                    personal: { ...formData.personal, url: v },
                  })
                }
              />
              <Field
                label="Avatar / Portrait Path"
                value={formData.personal.image}
                onChange={(v) =>
                  setFormData({
                    ...formData,
                    personal: { ...formData.personal, image: v },
                  })
                }
              />
              <Field
                label="Location"
                value={formData.personal.address.locality}
                onChange={(v) =>
                  setFormData({
                    ...formData,
                    personal: {
                      ...formData.personal,
                      address: { locality: v },
                    },
                  })
                }
              />
              <div className="sm:col-span-2">
                <TextAreaField
                  label="Bio Description"
                  value={formData.personal.description}
                  onChange={(v) =>
                    setFormData({
                      ...formData,
                      personal: { ...formData.personal, description: v },
                    })
                  }
                />
              </div>

              {/* Social Links */}
              <div className="space-y-3 sm:col-span-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs tracking-wider text-neutral-400 uppercase">
                    Social Links
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        personal: {
                          ...formData.personal,
                          social: [...formData.personal.social, "https://"],
                        },
                      })
                    }
                    className="inline-flex items-center gap-1 text-xs text-neutral-300 hover:text-white"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Link
                  </button>
                </div>
                {formData.personal.social.map((link, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      value={link}
                      onChange={(e) => {
                        const updated = [...formData.personal.social];
                        updated[idx] = e.target.value;
                        setFormData({
                          ...formData,
                          personal: { ...formData.personal, social: updated },
                        });
                      }}
                      className="flex-1 border border-white/15 bg-neutral-950 px-3 py-2 text-sm text-white outline-none focus:border-white"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const updated = formData.personal.social.filter(
                          (_, i) => i !== idx
                        );
                        setFormData({
                          ...formData,
                          personal: { ...formData.personal, social: updated },
                        });
                      }}
                      className="border border-white/15 px-3 text-neutral-400 hover:border-red-500/50 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ABOUT */}
          {activeTab === "about" && (
            <div className="space-y-5">
              <Field
                label="Section Title"
                value={formData.about.title}
                onChange={(v) =>
                  setFormData({
                    ...formData,
                    about: { ...formData.about, title: v },
                  })
                }
              />
              <TextAreaField
                label="About Content"
                rows={5}
                value={formData.about.content}
                onChange={(v) =>
                  setFormData({
                    ...formData,
                    about: { ...formData.about, content: v },
                  })
                }
              />
            </div>
          )}

          {/* SKILLS */}
          {activeTab === "skills" && (
            <div className="space-y-5">
              <div className="flex gap-2">
                <input
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && newSkill.trim()) {
                      e.preventDefault();
                      setFormData({
                        ...formData,
                        skills: [...formData.skills, newSkill.trim()],
                      });
                      setNewSkill("");
                    }
                  }}
                  placeholder="Add skill (e.g., Docker, GraphQL)..."
                  className="flex-1 border border-white/15 bg-neutral-950 px-3.5 py-2.5 text-sm text-white outline-none focus:border-white"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!newSkill.trim()) return;
                    setFormData({
                      ...formData,
                      skills: [...formData.skills, newSkill.trim()],
                    });
                    setNewSkill("");
                  }}
                  className="bg-white px-4 text-xs font-semibold tracking-wider text-black uppercase"
                >
                  Add
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {formData.skills.map((skill, idx) => (
                  <span
                    key={`${skill}-${idx}`}
                    className="inline-flex items-center gap-2 border border-white/15 bg-neutral-950 px-3 py-1.5 text-xs text-neutral-200"
                  >
                    <span>{skill}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData({
                          ...formData,
                          skills: formData.skills.filter((_, i) => i !== idx),
                        })
                      }
                      className="text-neutral-500 hover:text-red-400"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* PROJECTS */}
          {activeTab === "projects" && (
            <div className="space-y-6">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setFormData({
                      ...formData,
                      projects: [
                        ...formData.projects,
                        {
                          name: "New Project",
                          dates: "2026",
                          description: "",
                          video: "",
                          image: "/wire.png",
                          website: "https://",
                          tags: ["React", "TypeScript"],
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1.5 border border-white/25 px-3.5 py-2 text-xs uppercase hover:bg-white hover:text-black"
                >
                  <Plus className="h-4 w-4" /> Add Project
                </button>
              </div>

              {formData.projects.map((proj, idx) => (
                <div
                  key={idx}
                  className="space-y-4 border border-white/15 bg-neutral-950 p-5"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="font-mono text-xs text-neutral-400">
                      PROJECT #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData({
                          ...formData,
                          projects: formData.projects.filter(
                            (_, i) => i !== idx
                          ),
                        })
                      }
                      className="text-xs text-red-400 hover:underline"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="Project Name"
                      value={proj.name}
                      onChange={(v) => {
                        const updated = [...formData.projects];
                        updated[idx] = { ...proj, name: v };
                        setFormData({ ...formData, projects: updated });
                      }}
                    />
                    <Field
                      label="Dates"
                      value={proj.dates}
                      onChange={(v) => {
                        const updated = [...formData.projects];
                        updated[idx] = { ...proj, dates: v };
                        setFormData({ ...formData, projects: updated });
                      }}
                    />
                    <Field
                      label="Live Website URL"
                      value={proj.website}
                      onChange={(v) => {
                        const updated = [...formData.projects];
                        updated[idx] = { ...proj, website: v };
                        setFormData({ ...formData, projects: updated });
                      }}
                    />
                    <Field
                      label="Cover Image Path"
                      value={proj.image}
                      onChange={(v) => {
                        const updated = [...formData.projects];
                        updated[idx] = { ...proj, image: v };
                        setFormData({ ...formData, projects: updated });
                      }}
                    />
                    <Field
                      label="Hover Video Path"
                      value={proj.video}
                      onChange={(v) => {
                        const updated = [...formData.projects];
                        updated[idx] = { ...proj, video: v };
                        setFormData({ ...formData, projects: updated });
                      }}
                    />
                    <Field
                      label="Tags (comma-separated)"
                      value={proj.tags.join(", ")}
                      onChange={(v) => {
                        const updated = [...formData.projects];
                        updated[idx] = {
                          ...proj,
                          tags: v
                            .split(",")
                            .map((t) => t.trim())
                            .filter(Boolean),
                        };
                        setFormData({ ...formData, projects: updated });
                      }}
                    />
                    <div className="sm:col-span-2">
                      <TextAreaField
                        label="Description"
                        value={proj.description}
                        onChange={(v) => {
                          const updated = [...formData.projects];
                          updated[idx] = { ...proj, description: v };
                          setFormData({ ...formData, projects: updated });
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* SERVICES */}
          {activeTab === "services" && (
            <div className="space-y-6">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setServicesData([
                      ...servicesData,
                      {
                        number: String(servicesData.length + 1).padStart(
                          2,
                          "0"
                        ),
                        title: "New Service",
                        description: "",
                        images: [],
                      },
                    ])
                  }
                  className="inline-flex items-center gap-1.5 border border-white/25 px-3.5 py-2 text-xs uppercase hover:bg-white hover:text-black"
                >
                  <Plus className="h-4 w-4" /> Add Service
                </button>
              </div>

              {servicesData.map((srv, idx) => (
                <div
                  key={idx}
                  className="space-y-4 border border-white/15 bg-neutral-950 p-5"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="font-mono text-xs text-neutral-400">
                      SERVICE #{srv.number}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setServicesData(
                          servicesData.filter((_, i) => i !== idx)
                        )
                      }
                      className="text-xs text-red-400 hover:underline"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="Number (e.g. 01)"
                      value={srv.number}
                      onChange={(v) => {
                        const updated = [...servicesData];
                        updated[idx] = { ...srv, number: v };
                        setServicesData(updated);
                      }}
                    />
                    <Field
                      label="Title"
                      value={srv.title}
                      onChange={(v) => {
                        const updated = [...servicesData];
                        updated[idx] = { ...srv, title: v };
                        setServicesData(updated);
                      }}
                    />
                    <div className="sm:col-span-2">
                      <Field
                        label="Preview Images (comma-separated)"
                        value={srv.images.join(", ")}
                        onChange={(v) => {
                          const updated = [...servicesData];
                          updated[idx] = {
                            ...srv,
                            images: v
                              .split(",")
                              .map((img) => img.trim())
                              .filter(Boolean),
                          };
                          setServicesData(updated);
                        }}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <TextAreaField
                        label="Description"
                        value={srv.description}
                        onChange={(v) => {
                          const updated = [...servicesData];
                          updated[idx] = { ...srv, description: v };
                          setServicesData(updated);
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* EDUCATION */}
          {activeTab === "education" && (
            <div className="space-y-6">
              {formData.education.map((edu, idx) => (
                <div
                  key={idx}
                  className="grid gap-4 border border-white/15 bg-neutral-950 p-5 sm:grid-cols-2"
                >
                  <Field
                    label="School / College"
                    value={edu.school}
                    onChange={(v) => {
                      const updated = [...formData.education];
                      updated[idx] = { ...edu, school: v };
                      setFormData({ ...formData, education: updated });
                    }}
                  />
                  <Field
                    label="Duration"
                    value={edu.duration}
                    onChange={(v) => {
                      const updated = [...formData.education];
                      updated[idx] = { ...edu, duration: v };
                      setFormData({ ...formData, education: updated });
                    }}
                  />
                  <Field
                    label="School URL"
                    value={edu.schoolUrl}
                    onChange={(v) => {
                      const updated = [...formData.education];
                      updated[idx] = { ...edu, schoolUrl: v };
                      setFormData({ ...formData, education: updated });
                    }}
                  />
                  <Field
                    label="Details"
                    value={edu.details}
                    onChange={(v) => {
                      const updated = [...formData.education];
                      updated[idx] = { ...edu, details: v };
                      setFormData({ ...formData, education: updated });
                    }}
                  />
                </div>
              ))}
            </div>
          )}

          {/* HACKATHONS */}
          {activeTab === "hackathons" && (
            <div className="space-y-6">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setFormData({
                      ...formData,
                      hackathons: [
                        ...formData.hackathons,
                        {
                          name: "New Hackathon",
                          date: "2026",
                          location: "Nagpur",
                          logo: "/ycc.png",
                          description: "",
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1.5 border border-white/25 px-3.5 py-2 text-xs uppercase hover:bg-white hover:text-black"
                >
                  <Plus className="h-4 w-4" /> Add Hackathon
                </button>
              </div>

              {formData.hackathons.map((hack, idx) => (
                <div
                  key={idx}
                  className="space-y-4 border border-white/15 bg-neutral-950 p-5"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="font-mono text-xs text-neutral-400">
                      HACKATHON #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData({
                          ...formData,
                          hackathons: formData.hackathons.filter(
                            (_, i) => i !== idx
                          ),
                        })
                      }
                      className="text-xs text-red-400 hover:underline"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="Name"
                      value={hack.name}
                      onChange={(v) => {
                        const updated = [...formData.hackathons];
                        updated[idx] = { ...hack, name: v };
                        setFormData({ ...formData, hackathons: updated });
                      }}
                    />
                    <Field
                      label="Date"
                      value={hack.date}
                      onChange={(v) => {
                        const updated = [...formData.hackathons];
                        updated[idx] = { ...hack, date: v };
                        setFormData({ ...formData, hackathons: updated });
                      }}
                    />
                    <Field
                      label="Location"
                      value={hack.location}
                      onChange={(v) => {
                        const updated = [...formData.hackathons];
                        updated[idx] = { ...hack, location: v };
                        setFormData({ ...formData, hackathons: updated });
                      }}
                    />
                    <Field
                      label="Logo Path"
                      value={hack.logo}
                      onChange={(v) => {
                        const updated = [...formData.hackathons];
                        updated[idx] = { ...hack, logo: v };
                        setFormData({ ...formData, hackathons: updated });
                      }}
                    />
                    <div className="sm:col-span-2">
                      <TextAreaField
                        label="Description"
                        value={hack.description}
                        onChange={(v) => {
                          const updated = [...formData.hackathons];
                          updated[idx] = { ...hack, description: v };
                          setFormData({ ...formData, hackathons: updated });
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* CONTACT */}
          {activeTab === "contact" && (
            <div className="space-y-5">
              <Field
                label="Title"
                value={formData.contact.title}
                onChange={(v) =>
                  setFormData({
                    ...formData,
                    contact: { ...formData.contact, title: v },
                  })
                }
              />
              <Field
                label="Discord / CTA Link"
                value={formData.contact.discord}
                onChange={(v) =>
                  setFormData({
                    ...formData,
                    contact: { ...formData.contact, discord: v },
                  })
                }
              />
              <TextAreaField
                label="Contact Description"
                value={formData.contact.description}
                onChange={(v) =>
                  setFormData({
                    ...formData,
                    contact: { ...formData.contact, description: v },
                  })
                }
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------- REUSABLE INPUT HELPERS -------------------- */
function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="block text-xs tracking-wider text-neutral-400 uppercase">
        {label}
      </span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-white/15 bg-black px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-white"
      />
    </label>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  rows?: number;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="block text-xs tracking-wider text-neutral-400 uppercase">
        {label}
      </span>
      <textarea
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-white/15 bg-black px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-white"
      />
    </label>
  );
}
