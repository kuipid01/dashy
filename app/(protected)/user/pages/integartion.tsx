import React, { useEffect, useState } from "react";
import { Twitter, Facebook, Instagram, Video } from "lucide-react";
import { LucideIcon } from "lucide-react";
import { useFetchUser } from "@/app/(handlers)/auth-handlers/auth";
import {  loginInstagram } from "@/app/(handlers)/medias/instagram";

// --- TypeScript Definitions ---
type Status = "connected" | "disconnected" | "pending";
type IconKey = "twitter" | "facebook" | "instagram" | "tiktok";

interface Integration {
  id: string;
  name: string;
  description: string;
  icon: IconKey;
  status: Status;
  lastConnected?: string;
  enabled: boolean;
  onClick?: () => void;
}

interface StatusIndicatorProps {
  status: Status;
}

interface IntegrationCardProps {
  integration: Integration;
  onToggle: (id: string, enabled: boolean) => void;
  onConnect: (id: string) => void;
}

// --- Components ---

const StatusIndicator: React.FC<StatusIndicatorProps> = ({ status }) => {
  const statusConfig: Record<
    Status,
    { color: string; text: string; textColor: string; bgColor: string }
  > = {
    connected: {
      color: "bg-emerald-500",
      text: "Connected",
      textColor: "text-emerald-700",
      bgColor: "bg-emerald-50",
    },
    disconnected: {
      color: "bg-red-500",
      text: "Disconnected",
      textColor: "text-red-700",
      bgColor: "bg-red-50",
    },
    pending: {
      color: "bg-amber-500",
      text: "Connecting...",
      textColor: "text-amber-700",
      bgColor: "bg-amber-50",
    },
  };

  const config = statusConfig[status];

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full ${config.bgColor} mt-1`}
    >
      <div
        className={`w-1.5 h-1.5 rounded-full ${config.color} ${
          status === "pending" ? "animate-pulse" : ""
        }`}
      />
      <span className={`text-xs font-medium ${config.textColor}`}>
        {config.text}
      </span>
    </div>
  );
};

const IntegrationCard: React.FC<IntegrationCardProps> = ({
  integration,
  onToggle,
  onConnect,
}) => {
  const iconMap: Record<IconKey, LucideIcon> = {
    twitter: Twitter,
    facebook: Facebook,
    instagram: Instagram,
    tiktok: Video,
  };

  const IconComponent = iconMap[integration.icon] || Twitter;

  const handleToggle = () => {
    onToggle(integration.id, !integration.enabled);
  };

  const handleButtonClick = () => {
    if (integration.onClick) {
      integration.onClick(); // ✅ actually calls function
    } else {
      onConnect(integration.id);
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "Never";
    const date = new Date(dateString);
    return isNaN(date.getTime())
      ? "Invalid Date"
      : new Intl.DateTimeFormat("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }).format(date);
  };

  const statusColors: Record<Status, string> = {
    connected: "from-emerald-50 to-emerald-100/50 border-emerald-200",
    disconnected: "from-gray-50 to-gray-100/50 border-gray-200",
    pending: "from-amber-50 to-amber-100/50 border-amber-200",
  };

  const iconColors: Record<Status, string> = {
    connected:
      "bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/30",
    disconnected:
      "bg-gradient-to-br from-gray-400 to-gray-500 text-white shadow-lg shadow-gray-500/20",
    pending:
      "bg-gradient-to-br from-amber-500 to-amber-600 text-white shadow-lg shadow-amber-500/30",
  };

  return (
    <div
      className={`relative bg-gradient-to-br ${
        statusColors[integration.status]
      } rounded-2xl border-2 p-6 transition-all duration-300 hover:shadow-xl hover:scale-[1.02] ${
        integration.enabled ? "" : "opacity-60"
      }`}
    >
      {/* Toggle Switch */}
      <div className="absolute top-5 right-5">
        <label className="inline-flex items-center cursor-pointer group">
          <input
            type="checkbox"
            checked={integration.enabled}
            onChange={handleToggle}
            className="sr-only peer"
          />
          <div className="relative w-12 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300/50 rounded-full peer transition-all duration-300 peer-checked:bg-gradient-to-r peer-checked:from-blue-500 peer-checked:to-blue-600 shadow-inner group-hover:shadow-lg">
            <div className="absolute top-0.5 left-0.5 bg-white w-5 h-5 rounded-full transition-all duration-300 peer-checked:translate-x-6 shadow-md" />
          </div>
        </label>
      </div>

      {/* Icon and Header */}
      <div className="flex items-start gap-4 mb-4">
        <div
          className={`p-3.5 rounded-xl ${
            iconColors[integration.status]
          } transition-all duration-300`}
        >
          <IconComponent size={26} strokeWidth={2} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-semibold text-gray-900 mb-1.5">
            {integration.name}
          </h3>
          <StatusIndicator status={integration.status} />
        </div>
      </div>

      <p className="text-sm text-gray-600 leading-relaxed mb-5">
        {integration.description}
      </p>

      <div className="pt-4 border-t-2 border-white/80">
        <button
          onClick={handleButtonClick}
          disabled={integration.status === "pending" || !integration.enabled}
          className={`w-full py-2.5 px-4 rounded-xl font-semibold text-sm transition-all duration-300 transform ${
            integration.status === "connected"
              ? "bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-800 shadow-sm hover:shadow-md active:scale-95"
              : integration.status === "pending" || !integration.enabled
              ? "bg-gray-200 text-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 active:scale-95"
          }`}
        >
          {integration.status === "connected"
            ? "Reconnect"
            : integration.status === "pending"
            ? "Connecting..."
            : "Connect Now"}
        </button>
      </div>
    </div>
  );
};

// --- Main Component ---

const Integrations: React.FC = () => {
  const handleTiktokLogin = async () => {
    window.location.href = "http://localhost:4000/v1/api/tiktok/auth";
  };
  const handleInstagramLogin = async () => {
     loginInstagram();
  };

  const { user, isLoading: userLoading } = useFetchUser();
  const now = new Date();

  const [integrations, setIntegrations] = useState<Integration[]>([]);

  // ✅ Auto-update integrations whenever `user` changes
  useEffect(() => {
    if (userLoading) return;

    setIntegrations([
      {
        id: "tiktok",
        name: "TikTok",
        description:
          "Connect with your TikTok account to share updates and engage with followers.",
        icon: "tiktok",
        status:
          user?.TikTokTokenExpiresAt &&
          now < new Date(user.TikTokTokenExpiresAt)
            ? "connected"
            : user?.TikTokTokenExpiresAt
            ? "disconnected"
            : "pending",
        lastConnected: "2025-05-10T14:30:00Z",
        enabled: true,
        onClick: handleTiktokLogin,
      },
      {
        id: "facebook",
        name: "Facebook",
        description:
          "Link your Facebook page to share content and track engagement metrics.",
        icon: "facebook",
        status: "disconnected",
        lastConnected: "2025-04-22T09:15:00Z",
        enabled: true,
      },
      {
        id: "instagram",
        name: "Instagram",
        description:
          "Integrate with Instagram to manage your profile and analyze performance.",
        icon: "instagram",
        status: "disconnected",
        enabled: true,
        onClick: handleInstagramLogin,
      },
    ]);
  }, [user, userLoading]);

  const handleToggle = (id: string, enabled: boolean) => {
    setIntegrations((prev) =>
      prev.map((int) => (int.id === id ? { ...int, enabled } : int))
    );
  };

  const handleConnect = (id: string) => {
    setIntegrations((prev) =>
      prev.map((int) =>
        int.id === id && int.status !== "pending"
          ? { ...int, status: "pending" }
          : int
      )
    );

    setTimeout(() => {
      setIntegrations((prev) =>
        prev.map((int) =>
          int.id === id && int.status === "pending"
            ? {
                ...int,
                status: "connected",
                lastConnected: new Date().toISOString(),
              }
            : int
        )
      );
    }, 2000);
  };

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">
            Platform Integrations
          </h1>
          <p className="text-lg text-gray-500">
            Connect your favorite platforms to streamline your workflow and
            expand your reach.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {integrations.map((integration) => (
            <IntegrationCard
              key={integration.id}
              integration={integration}
              onToggle={handleToggle}
              onConnect={handleConnect}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Integrations;
