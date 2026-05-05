import InstallButton from "./InstallButton";

export default function ToolCard({ tool }) {
  return (
    <div>
      <h3>{tool.name}</h3>
      <p>{tool.description}</p>
      <InstallButton tool={tool} />
    </div>
  );
}