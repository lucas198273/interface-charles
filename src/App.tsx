import React, { useState, useEffect } from 'react';
import VehicleTable from './components/VehicleList/VehicleList';
import VehicleForm from './components/VehicleList/VehicleForm';
import Modal from './components/VehicleList/ModalProps';
import axios from 'axios';
type Vehicle = {
  id: number;
  placa: string;
  modelo: string;
  ano: number;
  cor: string;
};

const App: React.FC = () => {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [vehicleToDelete, setVehicleToDelete] = useState<Vehicle | null>(null);

  useEffect(() => {
    axios.get<Vehicle[]>('http://localhost:3000/veiculos')
      .then(response => setVehicles(response.data))
      .catch(error => console.error('Erro ao carregar veículos:', error));
  }, []);

  const handleEdit = (id: number) => {
    // Placeholder: abrir formulário de edição ou navegar para edição
    const vehicle = vehicles.find(v => v.id === id);
    if (vehicle) {
      // por enquanto só logamos — futuro: abrir modal com dados
      console.log('Editar veículo:', vehicle);
    }
  };

  const handleDelete = (id: number) => {
    const vehicle = vehicles.find(v => v.id === id);
    if (vehicle) {
      setVehicleToDelete(vehicle);
      setIsModalOpen(true);
    }
  };

  const confirmDelete = () => {
    if (vehicleToDelete) {
      axios.delete(`http://localhost:3000/veiculos/${vehicleToDelete.id}`)
        .then(() => {
          setVehicles(vehicles.filter(v => v.id !== vehicleToDelete.id));
          setIsModalOpen(false);
        })
        .catch(error => console.error('Erro ao excluir veículo:', error));
    }
  };

  const handleAdd = (vehicle: { placa: string; modelo: string; ano: number; cor: string }) => {
    // Validação básica do cliente antes de enviar
    if (!vehicle.placa || !vehicle.modelo || !vehicle.cor || !vehicle.ano) {
      console.error('Dados inválidos, todos os campos são obrigatórios:', vehicle);
      return;
    }

    console.log('Enviando payload para /veiculos:', vehicle);

    axios.post<Vehicle>('http://localhost:3000/veiculos', vehicle)
      .then(response => {
        setVehicles([...vehicles, response.data]);
      })
      .catch(error => {
        // Exibir informações mais completas do erro para diagnóstico
        // Axios Error pode ter response com dados do servidor
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const anyErr = error as any;
        if (anyErr.response) {
          console.error('Erro ao adicionar veículo - resposta do servidor:', anyErr.response.status, anyErr.response.data);
        } else {
          console.error('Erro ao adicionar veículo:', anyErr.message || anyErr);
        }
      });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 text-gray-800 max-w-7xl mx-auto w-full">
      <header className="bg-blue-600 text-white p-4">
        <h1 className="text-3xl">Gestão de Veículos</h1>
      </header>
      <main className="pt-20 flex flex-col w-full">
        <div className="container mx-auto p-4">
          <h2 className="text-2xl mb-4">Adicionar Novo Veículo</h2>
          <VehicleForm onSubmit={handleAdd} />
          <h2 className="text-2xl mt-8 mb-4">Lista de Veículos</h2>
          <VehicleTable
            vehicles={vehicles}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </main>
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={confirmDelete}
      />
    </div>
  );
};

export default App;
