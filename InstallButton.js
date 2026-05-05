export default function InstallButton({ tool }) {
    const install = () => {
      alert(`Installing ${tool.name}`);
    };
  
    return <button onClick={install}>Install</button>;
  }