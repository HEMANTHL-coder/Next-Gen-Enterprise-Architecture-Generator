import React from 'react';
import { BookOpen, Server, Terminal } from 'lucide-react';

export const DocsPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12 space-y-8 text-slate-200">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950 text-indigo-300 text-xs font-semibold border border-indigo-500/30">
          <BookOpen className="w-3.5 h-3.5" /> Documentation
        </div>
        <h1 className="text-3xl font-extrabold text-white">AutoArch AI Developer Documentation</h1>
        <p className="text-sm text-slate-400">Comprehensive guide to prompt engineering, system modeling, and ZIP export</p>
      </div>

      <div className="space-y-6">
        <div className="p-6 rounded-2xl bg-[#0f121d] border border-white/10 space-y-3">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Terminal className="w-5 h-5 text-indigo-400" />
            Prompt Engineering Guidelines
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            AutoArch AI converts natural language system prompts into fully realized microservices topology. For optimal results, include key architectural terms:
          </p>
          <ul className="text-xs text-slate-400 space-y-1 list-disc pl-5">
            <li>Specify Gateway protocols: <code className="text-indigo-300">API Gateway</code>, <code className="text-indigo-300">Rate Limiting</code>, <code className="text-indigo-300">SSL Termination</code></li>
            <li>Specify Database engines: <code className="text-indigo-300">PostgreSQL</code>, <code className="text-indigo-300">Redis Cache</code>, <code className="text-indigo-300">MongoDB</code></li>
            <li>Specify Async Messaging: <code className="text-indigo-300">Kafka</code>, <code className="text-indigo-300">RabbitMQ</code></li>
            <li>Specify Deployment target: <code className="text-indigo-300">Docker</code>, <code className="text-indigo-300">Kubernetes</code></li>
          </ul>
        </div>

        <div className="p-6 rounded-2xl bg-[#0f121d] border border-white/10 space-y-3">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Server className="w-5 h-5 text-cyan-400" />
            Backend Architecture Details
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Every architecture includes a complete Spring Boot 3 + Java 21 backend codebase located under <code className="text-cyan-300">/backend</code> with Maven POM dependencies, Spring Security JWT authentication, JPA entities, and Swagger REST API annotations.
          </p>
        </div>
      </div>
    </div>
  );
};
