import React from 'react';

const WorkflowCard = ({ workflow }: { workflow: any }) => (
  <div className="skill-card p-6 rounded-lg">
    <h3 className="text-xl font-bold mb-3 text-cyan-400">{workflow.title}</h3>
    <p className="text-gray-300 mb-4">{workflow.description}</p>
    <div className="flex flex-wrap gap-2">
      {workflow.tools.map((tool: string, index: number) => (
        <span key={index} className="px-2 py-1 bg-purple-600 rounded text-sm">
          {tool}
        </span>
      ))}
    </div>
  </div>
);

const AIWorkflows = () => {
  const workflows = [
    {
      title: "Automated Vulnerability Scanning",
      description: "AI-powered Nmap + custom scripts for intelligent reconnaissance",
      tools: ["Python", "Nmap", "GPT API", "ReconX"]
    },
    {
      title: "Prompt Engineering for Security",
      description: "Custom prompts for threat analysis and report generation",
      tools: ["OpenAI API", "Security Frameworks", "Python"]
    },
    {
      title: "Intelligent Log Analysis",
      description: "Machine learning for anomaly detection in security logs",
      tools: ["Python", "Scikit-learn", "Wireshark", "Custom ML Models"]
    }
  ];

  return (
    <section className="py-16 px-8">
      <h2 className="text-4xl font-bold text-center mb-12 glitch-text">
        AI-Enhanced Security Workflows
      </h2>
      <div className="grid md:grid-cols-3 gap-8">
        {workflows.map((workflow, index) => (
          <WorkflowCard key={index} workflow={workflow} />
        ))}
      </div>
    </section>
  );
};

export default AIWorkflows;