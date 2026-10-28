import React from 'react';

interface TechIconProps {
  name: string;
  className?: string;
}

const LOGO_PATHS: Record<string, string> = {
  python: '/logos/tech/python.svg',
  fastapi: '/logos/tech/fastapi.svg',
  pytorch: '/logos/tech/pytorch.svg',
  torch: '/logos/tech/pytorch.svg',
  docker: '/logos/tech/docker.svg',
  react: '/logos/tech/react.svg',
  typescript: '/logos/tech/typescript.svg',
  ts: '/logos/tech/typescript.svg',
  kafka: '/logos/tech/kafka.svg',
  apachekafka: '/logos/tech/kafka.svg',
  spark: '/logos/tech/spark.svg',
  apachespark: '/logos/tech/spark.svg',
  postgresql: '/logos/tech/postgresql.svg',
  postgres: '/logos/tech/postgresql.svg',
  redis: '/logos/tech/redis.svg',
  git: '/logos/tech/git.svg',
  github: '/logos/tech/git.svg',
  tailwind: '/logos/tech/tailwindcss.svg',
  tailwindcss: '/logos/tech/tailwindcss.svg',
  neo4j: '/logos/tech/neo4j.svg',
  linux: '/logos/tech/linux.svg',
  postman: '/logos/tech/postman.svg',
  vscode: '/logos/tech/vscode.svg',
  kubernetes: '/logos/tech/kubernetes.svg',
  k8s: '/logos/tech/kubernetes.svg',
  scikitlearn: '/logos/tech/scikitlearn.svg',
  sklearn: '/logos/tech/scikitlearn.svg',
  java: '/logos/tech/java.svg',
  mongodb: '/logos/tech/mongodb.svg',
  mysql: '/logos/tech/mysql.svg',
  spring: '/logos/tech/spring.svg',
  springboot: '/logos/tech/spring.svg',
  nextjs: '/logos/tech/nextjs.svg',
  ollama: '/logos/tech/ollama.svg',
  oracle: '/logos/institutions/oracle.svg',
  linkedin: '/logos/institutions/linkedin.svg',
  datacamp: '/logos/institutions/datacamp.svg'
};

export const TechIcon: React.FC<TechIconProps> = ({ name, className = 'w-4 h-4' }) => {
  const normalized = name.toLowerCase().replace(/[^a-z0-9]/g, '');

  // Exact or substring match in real logos
  let matchedPath: string | null = null;
  for (const [key, path] of Object.entries(LOGO_PATHS)) {
    if (normalized === key || normalized.includes(key)) {
      matchedPath = path;
      break;
    }
  }

  if (matchedPath) {
    return (
      <img
        src={matchedPath}
        alt={name}
        className={`${className} object-contain inline-block shrink-0`}
        loading="lazy"
      />
    );
  }

  // Fallback for LLM / multi-agent libraries
  if (normalized.includes('langgraph') || normalized.includes('langchain')) {
    return (
      <div className={`${className} rounded-full bg-blue-600/20 text-blue-500 dark:text-blue-400 flex items-center justify-center font-mono text-[9px] font-bold shrink-0`}>
        LG
      </div>
    );
  }

  if (normalized.includes('chroma')) {
    return (
      <div className={`${className} rounded-full bg-purple-600/20 text-purple-500 dark:text-purple-400 flex items-center justify-center font-mono text-[9px] font-bold shrink-0`}>
        CH
      </div>
    );
  }

  // Generic fallback code icon
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
};
