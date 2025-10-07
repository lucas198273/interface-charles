import React, { useState} from 'react';

interface VehicleFormProps {
  onSubmit: (vehicle: { placa: string; modelo: string; ano: number; cor: string }) => void;
  initialData?: { placa: string; modelo: string; ano: number; cor: string };
}

const VehicleForm: React.FC<VehicleFormProps> = ({ onSubmit, initialData }) => {
  const [placa, setPlaca] = useState(initialData?.placa || '');
  const [modelo, setModelo] = useState(initialData?.modelo || '');
  const [ano, setAno] = useState(initialData?.ano || 0);
  const [cor, setCor] = useState(initialData?.cor || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ placa, modelo, ano, cor });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block">Placa</label>
        <input
          type="text"
          value={placa}
          onChange={(e) => setPlaca(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded"
        />
      </div>
      <div>
        <label className="block">Modelo</label>
        <input
          type="text"
          value={modelo}
          onChange={(e) => setModelo(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded"
        />
      </div>
      <div>
        <label className="block">Ano</label>
        <input
          type="number"
          value={ano}
          onChange={(e) => setAno(Number(e.target.value))}
          className="w-full px-4 py-2 border border-gray-300 rounded"
        />
      </div>
      <div>
        <label className="block">Cor</label>
        <input
          type="text"
          value={cor}
          onChange={(e) => setCor(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded"
        />
      </div>
      <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
        {initialData ? 'Atualizar' : 'Adicionar'}
      </button>
    </form>
  );
};

export default VehicleForm;
