import React, { useState } from 'react';
import { useArchitectureStore } from '../../store/useArchitectureStore';
import { Database, Table, Key, Copy, Check } from 'lucide-react';

export const ErDiagramView: React.FC = () => {
  const { currentArchitecture } = useArchitectureStore();
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (!currentArchitecture || !currentArchitecture.databases.length) {
    return (
      <div className="p-8 text-center text-slate-400 bg-[#0f121d] rounded-2xl border border-white/10">
        No database design schemas found for this architecture.
      </div>
    );
  }

  const generateSQLScript = (dbIndex: number) => {
    const db = currentArchitecture.databases[dbIndex];
    let sql = `-- AutoArch AI Database Schema Export for ${db.serviceName} (${db.dbType})\n\n`;

    db.tables.forEach((table) => {
      sql += `CREATE TABLE ${table.name} (\n`;
      const fieldDefs = table.fields.map((f) => {
        let line = `  ${f.name.padEnd(20)} ${f.type}`;
        if (f.primaryKey) line += ' PRIMARY KEY';
        if (f.nullable === false) line += ' NOT NULL';
        return line;
      });
      sql += fieldDefs.join(',\n');
      sql += `\n);\n\n`;
    });

    navigator.clipboard.writeText(sql);
    setCopiedIndex(dbIndex);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-6">
      {currentArchitecture.databases.map((db, idx) => (
        <div key={idx} className="p-6 rounded-2xl bg-[#0f121d] border border-white/10 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
                <Database className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{db.serviceName} Schema</h3>
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">{db.dbType} Database</span>
              </div>
            </div>

            <button
              onClick={() => generateSQLScript(idx)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-white/10 transition-colors"
            >
              {copiedIndex === idx ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              {copiedIndex === idx ? 'SQL Copied!' : 'Copy DDL SQL'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {db.tables.map((table, tIdx) => (
              <div key={tIdx} className="rounded-xl bg-slate-900/90 border border-white/10 overflow-hidden shadow-lg">
                <div className="px-4 py-2.5 bg-slate-950/80 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Table className="w-4 h-4 text-cyan-400" />
                    <span className="font-bold text-white text-sm font-mono">{table.name}</span>
                  </div>
                  <span className="text-[10px] text-slate-400">{table.fields.length} Columns</span>
                </div>

                <div className="p-3 divide-y divide-white/5 font-mono text-xs">
                  {table.fields.map((field, fIdx) => (
                    <div key={fIdx} className="py-1.5 flex items-center justify-between text-slate-300">
                      <div className="flex items-center gap-1.5">
                        {field.primaryKey && <Key className="w-3.5 h-3.5 text-amber-400" />}
                        <span className={field.primaryKey ? 'font-semibold text-white' : ''}>{field.name}</span>
                      </div>
                      <span className="text-slate-400 text-[11px]">{field.type}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
