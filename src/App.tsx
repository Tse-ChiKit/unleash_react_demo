import { useFlag, useVariant } from "@unleash/proxy-client-react";

import "./styles.css";

export default function App() {
  //pre-defined features
  const features = [
    { name: "file-QnA", label: "file-QnA" },
    { name: "translate", label: "Translate" },
    { name: "text-assistant", label: "Text Assistant" },
  ];

  const customContext_features = [
    { name: "adm-text-assisstant", label: "Admin Text Assisstant" },
    { name: "usr-text-assisstant", label: "User Text Assisstant" },
  ];

  return (
    <div className="App">
      <p className="l-2">Feature Flags</p>
      <FeatureContainer features={features} />
      <p className="l-2">Feature Flags with Context</p>
      <FeatureContainer features={customContext_features} />
    </div>
  );
}

const FeatureContainer = ({ features }: any) => {
  return (
    <div>
      <div className="flex flex-wrap gap-4 p-4 border rounded-lg">
        {features.map((feature: any) => (
          <FeatureItem key={feature.name} feature={feature} />
        ))}
      </div>
    </div>
  );
};

const FeatureItem = ({ feature }: any) => {
  const isEnabled = useFlag(feature.name);

  if (!isEnabled) return null;

  return (
    <div className="relative p-4 border rounded-lg shadow-md w-40">
      <div className="mt-4 text-center font-medium">{feature.label}</div>
    </div>
  );
};
