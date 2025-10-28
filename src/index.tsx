import React from "react";
import ReactDOM from "react-dom/client";
import { FlagProvider } from "@unleash/proxy-client-react";
import App from "./App";

const rootElement = document.getElementById("root")!;
const root = ReactDOM.createRoot(rootElement);

function genRandomId(): string {
    return crypto.randomUUID();
}

root.render(
    <React.StrictMode>
        <FlagProvider
            config={{
                url: "http://localhost:4242/api/frontend/", // Your front-end API URL or the Unleash proxy's URL (https://<proxy-url>/proxy)
                clientKey:
                    "default:development.unleash-insecure-frontend-api-token", // A client-side API token OR one of your proxy's designated client keys
                refreshInterval: 8, // How often (in seconds) the client should poll the proxy for updates
                appName: "codesandbox-react", // The name of your application. It's only used for identifying your application
                context: {
                    userId: genRandomId(),
                    properties: {
                        role: "admin",
                        department: "wpb",
                        env: "sit",
                    },
                },
            }}
        >
            <App />
        </FlagProvider>
    </React.StrictMode>
);
