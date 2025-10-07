// src/components/VehicleList.tsx
import React from 'react';

interface Vehicle {
  id: number;
  placa: string;
  modelo: string;
  ano: number;
  cor: string;
}

interface VehicleListProps {
  vehicles: Vehicle[];
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

const VehicleList: React.FC<VehicleListProps> = ({ vehicles, onEdit, onDelete }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full table-auto">
        <thead>
          <tr className="bg-gray-100">
            <th className="px-4 py-2">ID</th>
            <th className="px-4 py-2">Placa</th>
            <th className="px-4 py-2">Modelo</th>
            <th className="px-4 py-2">Ano</th>
            <th className="px-4 py-2">Cor</th>
            <th className="px-4 py-2">Ações</th>
          </tr>
        </thead>
        <tbody>
          {vehicles && vehicles.length > 0 ? (
            vehicles.map((vehicle) => (
              <tr key={vehicle.id} className="border-t">
                <td className="px-4 py-2">{vehicle.id}</td>
                <td className="px-4 py-2">{vehicle.placa}</td>
                <td className="px-4 py-2">{vehicle.modelo}</td>
                <td className="px-4 py-2">{vehicle.ano}</td>
                <td className="px-4 py-2">{vehicle.cor}</td>
                <td className="px-4 py-2 space-x-2">
                  <button onClick={() => onEdit(vehicle.id)} className="px-2 py-1 bg-yellow-400 text-black rounded">Editar</button>
                  <button onClick={() => onDelete(vehicle.id)} className="px-2 py-1 bg-red-500 text-white rounded">Excluir</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} className="px-4 py-2 text-center">Nenhum veículo encontrado</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default VehicleList;
