import React, { useState } from 'react';
import { Search, ChevronLeft, ChevronRight, Scissors, User, Calendar, Star, Clock, X, MapPin, Phone, Instagram } from 'lucide-react';

// Dados dos serviços
const todosServicos = [
  {
    id: 1,
    nome: 'Corte Masculino',
    descricao: 'Corte moderno e estiloso para homens',
    preco: 'R$ 60,00',
    duracao: '30 min',
    imagem: 'https://st2.depositphotos.com/3261171/10427/i/450/depositphotos_104273602-stock-photo-professional-barber-styling-hair-of.jpg',
    popular: true
  },
  {
    id: 2,
    nome: 'Escova',
    descricao: 'Escova modeladora para finalização',
    preco: 'R$ 20,00',
    duracao: '20 min',
    imagem: 'https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?w=400&h=300&fit=crop'
  },
  {
    id: 3,
    nome: 'Barba',
    descricao: 'Aparar e modelar a barba com precisão',
    preco: 'R$ 50,00',
    duracao: '20 min',
    imagem: 'https://media.istockphoto.com/id/1773270658/pt/foto/professional-hairdresser-working-with-bearded-client-in-barbershop-closeup-black-and-white.jpg?s=612x612&w=0&k=20&c=8pxiSlaIkonkkyM1uFwqfEqr76PcKZ9io_3CdArvfWg='
  },
  {
    id: 4,
    nome: 'Corte e Barba',
    descricao: 'Combo completo: corte masculino + barba',
    preco: 'R$ 65,00',
    duracao: '50 min',
    imagem: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=300&fit=crop',
    desconto: '10% OFF'
  },
  {
    id: 5,
    nome: 'Sobrancelha (Pinça)',
    descricao: 'Design e limpeza de sobrancelhas com pinça',
    preco: 'R$ 30,00',
    duracao: '15 min',
    imagem: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop'
  },
  {
    id: 6,
    nome: 'Acabamento/Pezinho',
    descricao: 'Finalização e acabamento do corte',
    preco: 'R$ 15,00',
    duracao: '15 min',
    imagem: 'https://img.freepik.com/fotos-premium/corte-de-cabelo-masculino-cabeleireiro-barbearia-corte-de-cabelo-profissional_627545-304.jpg'
  },
  {
    id: 7,
    nome: 'Higienização Capilar',
    descricao: 'Limpeza profunda do couro cabeludo',
    preco: 'R$ 15,00',
    duracao: '20 min',
    imagem: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?w=400&h=300&fit=crop'
  },
  {
    id: 8,
    nome: 'Hidratação',
    descricao: 'Tratamento hidratante para cabelos',
    preco: 'R$ 25,00',
    duracao: '30 min',
    imagem: 'https://images.unsplash.com/photo-1562004760-aceed7bb0fe3?w=400&h=300&fit=crop'
  },
  {
    id: 9,
    nome: 'Nutrição',
    descricao: 'Tratamento nutritivo para cabelos danificados',
    preco: 'R$ 30,00',
    duracao: '35 min',
    imagem: 'https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?w=400&h=300&fit=crop'
  }
];

const horariosDisponiveis = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
];

const profissionais = [
  {
    id: 1,
    nome: 'Carlos Silva',
    especialidade: 'Cortes Clássicos & Modernos',
    foto: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    avaliacao: 4.9,
    experiencia: '8 anos'
  },
  {
    id: 2,
    nome: 'Ricardo Santos',
    especialidade: 'Barbas & Bigodes',
    foto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    avaliacao: 4.8,
    experiencia: '6 anos'
  },
  {
    id: 3,
    nome: 'André Costa',
    especialidade: 'Cortes Criativos & Desenhos',
    foto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    avaliacao: 4.9,
    experiencia: '10 anos'
  },
  {
    id: 4,
    nome: 'Thiago Oliveira',
    especialidade: 'Tratamentos Capilares',
    foto: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face',
    avaliacao: 4.7,
    experiencia: '5 anos'
  }
];

// Estilos reutilizáveis
const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #000000 0%, #111111 50%, #1a1a1a 100%)',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
  },
  header: {
    background: 'rgba(0, 0, 0, 0.95)',
    backdropFilter: 'blur(20px)',
    borderBottom: '1px solid rgba(255, 215, 0, 0.3)',
    position: 'sticky',
    top: 0,
    zIndex: 50,
    boxShadow: '0 4px 30px rgba(0, 0, 0, 0.5)'
  },
  logo: {
    width: '48px',
    height: '48px',
    background: 'linear-gradient(135deg, #ffd700 0%, #ffb347 100%)',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 8px 32px rgba(255, 215, 0, 0.4)'
  },
  searchInput: {
    width: '100%',
    paddingLeft: '48px',
    paddingRight: '16px',
    paddingTop: '12px',
    paddingBottom: '12px',
    background: '#1a1a1a',
    border: '1px solid rgba(255, 215, 0, 0.3)',
    borderRadius: '25px',
    color: '#ffffff',
    fontSize: '14px',
    outline: 'none',
    transition: 'all 0.3s ease'
  },
  button: {
    background: 'linear-gradient(135deg, #ffd700 0%, #ffb347 100%)',
    color: '#000',
    border: 'none',
    padding: '16px 24px',
    borderRadius: '16px',
    fontSize: '16px',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: '0 8px 32px rgba(255, 215, 0, 0.4)',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  },
  serviceCard: {
    background: 'rgba(20, 20, 20, 0.8)',
    backdropFilter: 'blur(20px)',
    borderRadius: '24px',
    overflow: 'hidden',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.7)',
    border: '1px solid rgba(255, 215, 0, 0.2)',
    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
    minWidth: '320px',
    position: 'relative'
  }
};

// Componente Modal Unificado
const AgendamentoModal = ({ show, servico, onClose }) => {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedProfessional, setSelectedProfessional] = useState(null);

  const getDataMinima = () => {
    const hoje = new Date();
    return hoje.toISOString().split('T')[0];
  };

  const confirmarAgendamento = () => {
    if (!selectedDate || !selectedTime || !selectedProfessional) {
      alert('Por favor, selecione uma data, horário e profissional');
      return;
    }
    const date = new Date(selectedDate);
    alert(`Agendamento confirmado!\n\nServiço: ${servico.nome}\nProfissional: ${selectedProfessional.nome}\nData: ${date.toLocaleDateString('pt-BR')}\nHorário: ${selectedTime}\nPreço: ${servico.preco}`);
    onClose();
    setSelectedDate('');
    setSelectedTime('');
    setSelectedProfessional(null);
  };

  const fecharModal = () => {
    onClose();
    setSelectedDate('');
    setSelectedTime('');
    setSelectedProfessional(null);
  };

  if (!show || !servico) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.8)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '16px'
    }}>
      <div style={{
        background: 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)',
        borderRadius: '24px',
        width: '100%',
        maxWidth: '500px',
        maxHeight: '90vh',
        overflow: 'auto',
        border: '1px solid rgba(255, 215, 0, 0.3)',
        boxShadow: '0 32px 80px rgba(0, 0, 0, 0.8)'
      }}>
        {/* Header do Modal */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '24px',
          borderBottom: '1px solid rgba(255, 215, 0, 0.2)'
        }}>
          <div>
            <h2 style={{
              fontSize: '28px',
              fontWeight: '700',
              color: '#ffffff',
              margin: '0 0 4px 0',
              textShadow: '0 2px 4px rgba(0,0,0,0.5)'
            }}>
              Agendar Serviço
            </h2>
            <p style={{
              fontSize: '16px',
              color: '#ffd700',
              margin: 0
            }}>
              Escolha a data e horário
            </p>
          </div>
          <button
            onClick={fecharModal}
            style={{
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: '12px',
              padding: '8px',
              color: '#ef4444',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.3s ease'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Conteúdo do Modal */}
        <div style={{ padding: '24px' }}>
          {/* Informações do Serviço */}
          <div style={{
            background: 'rgba(0, 0, 0, 0.3)',
            borderRadius: '16px',
            padding: '20px',
            marginBottom: '24px',
            border: '1px solid rgba(255, 215, 0, 0.2)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <img 
                src={servico.imagem} 
                alt={servico.nome}
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '12px',
                  objectFit: 'cover'
                }}
              />
              <div style={{ flex: 1 }}>
                <h3 style={{
                  fontSize: '18px',
                  fontWeight: '600',
                  color: '#ffffff',
                  margin: '0 0 4px 0'
                }}>
                  {servico.nome}
                </h3>
                <p style={{
                  fontSize: '14px',
                  color: '#cccccc',
                  margin: '0 0 8px 0'
                }}>
                  {servico.descricao}
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <span style={{
                    fontSize: '16px',
                    fontWeight: '600',
                    color: '#ffd700'
                  }}>
                    {servico.preco}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', color: '#888' }}>
                    <Clock size={14} style={{ marginRight: '4px' }} />
                    <span style={{ fontSize: '12px' }}>{servico.duracao}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Seleção de Profissional */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'block',
              fontSize: '16px',
              fontWeight: '600',
              color: '#ffffff',
              marginBottom: '12px'
            }}>
              <User size={16} style={{ marginRight: '8px', display: 'inline' }} />
              Escolha o Profissional
            </label>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '12px',
              maxHeight: '300px',
              overflow: 'auto',
              padding: '8px',
              background: 'rgba(0, 0, 0, 0.2)',
              borderRadius: '12px',
              border: '1px solid rgba(255, 215, 0, 0.2)'
            }}>
              {profissionais.map((profissional) => (
                <div
                  key={profissional.id}
                  onClick={() => setSelectedProfessional(profissional)}
                  style={{
                    padding: '16px',
                    background: selectedProfessional?.id === profissional.id 
                      ? 'linear-gradient(135deg, rgba(255, 215, 0, 0.2) 0%, rgba(255, 179, 71, 0.2) 100%)'
                      : 'rgba(255, 255, 255, 0.05)',
                    border: selectedProfessional?.id === profissional.id 
                      ? '2px solid #ffd700'
                      : '1px solid rgba(255, 255, 255, 0.1)',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <img 
                    src={profissional.foto} 
                    alt={profissional.nome}
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: selectedProfessional?.id === profissional.id 
                        ? '2px solid #ffd700' 
                        : '2px solid rgba(255, 255, 255, 0.2)'
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h4 style={{
                      fontSize: '14px',
                      fontWeight: '600',
                      color: selectedProfessional?.id === profissional.id ? '#ffd700' : '#ffffff',
                      margin: '0 0 2px 0',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}>
                      {profissional.nome}
                    </h4>
                    <p style={{
                      fontSize: '11px',
                      color: '#cccccc',
                      margin: '0 0 4px 0',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}>
                      {profissional.especialidade}
                    </p>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'space-between',
                      fontSize: '10px',
                      color: '#999'
                    }}>
                      <span style={{ display: 'flex', alignItems: 'center' }}>
                        <Star size={10} style={{ marginRight: '2px' }} fill="currentColor" />
                        {profissional.avaliacao}
                      </span>
                      <span>{profissional.experiencia}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Seleção de Data */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{
              display: 'block',
              fontSize: '16px',
              fontWeight: '600',
              color: '#ffffff',
              marginBottom: '8px'
            }}>
              <Calendar size={16} style={{ marginRight: '8px', display: 'inline' }} />
              Data do Agendamento
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={getDataMinima()}
              style={{
                width: '100%',
                padding: '12px 16px',
                background: '#1a1a1a',
                border: '1px solid rgba(255, 215, 0, 0.3)',
                borderRadius: '12px',
                color: '#ffffff',
                fontSize: '16px',
                outline: 'none',
                transition: 'all 0.3s ease'
              }}
            />
          </div>

          {/* Seleção de Horário */}
          <div style={{ marginBottom: '32px' }}>
            <label style={{
              display: 'block',
              fontSize: '16px',
              fontWeight: '600',
              color: '#ffffff',
              marginBottom: '12px'
            }}>
              <Clock size={16} style={{ marginRight: '8px', display: 'inline' }} />
              Horário Disponível
            </label>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '8px',
              maxHeight: '200px',
              overflow: 'auto',
              padding: '8px',
              background: 'rgba(0, 0, 0, 0.2)',
              borderRadius: '12px',
              border: '1px solid rgba(255, 215, 0, 0.2)'
            }}>
              {horariosDisponiveis.map((horario) => (
                <button
                  key={horario}
                  onClick={() => setSelectedTime(horario)}
                  style={{
                    padding: '12px',
                    background: selectedTime === horario 
                      ? 'linear-gradient(135deg, #ffd700 0%, #ffb347 100%)'
                      : 'rgba(255, 255, 255, 0.1)',
                    color: selectedTime === horario ? '#000000' : '#ffffff',
                    border: selectedTime === horario 
                      ? '1px solid #ffd700'
                      : '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: selectedTime === horario ? '600' : '400',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {horario}
                </button>
              ))}
            </div>
          </div>

          {/* Botões de Ação */}
          <div style={{
            display: 'flex',
            gap: '12px'
          }}>
            <button
              onClick={fecharModal}
              style={{
                flex: 1,
                padding: '14px 16px',
                background: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                borderRadius: '12px',
                color: '#ef4444',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              Cancelar
            </button>
            <button
              onClick={confirmarAgendamento}
              disabled={!selectedDate || !selectedTime || !selectedProfessional}
              style={{
                flex: 2,
                padding: '14px 16px',
                background: (!selectedDate || !selectedTime || !selectedProfessional) ? '#666' : 'linear-gradient(135deg, #ffd700 0%, #ffb347 100%)',
                border: 'none',
                borderRadius: '12px',
                color: (!selectedDate || !selectedTime || !selectedProfessional) ? '#999' : '#000000',
                fontSize: '16px',
                fontWeight: '600',
                cursor: (!selectedDate || !selectedTime || !selectedProfessional) ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              ✂️ Confirmar Agendamento
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Componente TodosServicos
const TodosServicos = ({ onBack, user }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const abrirModal = (servico) => {
    setSelectedService(servico);
    setShowModal(true);
  };

  const fecharModal = () => {
    setShowModal(false);
    setSelectedService(null);
  };
  
  const filteredServicos = todosServicos.filter(servico =>
    servico.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    servico.descricao.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <button
                onClick={onBack}
                className="back-btn"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 16px',
                  background: 'rgba(255, 215, 0, 0.15)',
                  border: '1px solid rgba(255, 215, 0, 0.3)',
                  borderRadius: '12px',
                  color: '#ffd700',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500',
                  transition: 'all 0.3s ease'
                }}
              >
                <ChevronLeft size={18} />
                Voltar
              </button>
              <div>
                <h1 style={{ fontSize: '28px', fontWeight: '700', color: '#ffffff', margin: 0 }}>
                  Todos os Serviços
                </h1>
                <p style={{ fontSize: '14px', color: '#ffd700', margin: 0 }}>
                  Escolha o serviço desejado
                </p>
              </div>
            </div>

            <div style={{ flex: 1, maxWidth: '400px', margin: '0 32px' }}>
              <div style={{ position: 'relative' }}>
                <Search style={{
                  position: 'absolute',
                  left: '16px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#666666',
                  width: '20px',
                  height: '20px'
                }} />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={styles.searchInput}
                  placeholder="Procurar serviços..."
                />
              </div>
            </div>

            <div style={{ 
              background: 'rgba(255, 215, 0, 0.15)',
              padding: '8px 16px',
              borderRadius: '12px',
              color: '#ffd700',
              fontSize: '14px'
            }}>
              {user?.email || 'Usuário'}
            </div>
          </div>
        </div>
      </header>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 20px' }}>
        {filteredServicos.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '64px 0',
            background: 'rgba(20, 20, 20, 0.5)',
            borderRadius: '24px',
            border: '1px solid rgba(255, 215, 0, 0.2)'
          }}>
            <Scissors size={64} color="#555555" style={{ marginBottom: '24px' }} />
            <h3 style={{ fontSize: '24px', fontWeight: '600', color: '#888888', margin: '0 0 8px 0' }}>
              Nenhum serviço encontrado
            </h3>
            <p style={{ color: '#666666', margin: 0 }}>Tente buscar por outro termo.</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px'
          }}>
            {filteredServicos.map((servico) => (
              <ServiceCard key={servico.id} servico={servico} onAgendarClick={abrirModal} />
            ))}
          </div>
        )}
      </div>

      {/* Modal de Agendamento Unificado */}
      <AgendamentoModal
        show={showModal}
        servico={selectedService}
        onClose={fecharModal}
      />
    </div>
  );
};

// Componente ServiceCard reutilizável
const ServiceCard = ({ servico, onAgendarClick }) => (
  <div 
    className="service-card"
    style={styles.serviceCard}
  >
    {servico.popular && (
      <div style={{
        position: 'absolute',
        top: '16px',
        left: '16px',
        background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)',
        color: '#ffffff',
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '600',
        zIndex: 5,
        boxShadow: '0 4px 12px rgba(255, 107, 107, 0.4)'
      }}>
        🔥 Popular
      </div>
    )}

    {servico.desconto && (
      <div style={{
        position: 'absolute',
        top: '16px',
        left: '16px',
        background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
        color: '#ffffff',
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '600',
        zIndex: 5,
        boxShadow: '0 4px 12px rgba(139, 92, 246, 0.4)'
      }}>
        💰 {servico.desconto}
      </div>
    )}

    <div style={{ 
      position: 'relative', 
      height: '200px', 
      overflow: 'hidden',
      background: 'linear-gradient(135deg, rgba(255, 215, 0, 0.1) 0%, rgba(255, 179, 71, 0.1) 100%)'
    }}>
      <img 
        src={servico.imagem} 
        alt={servico.nome}
        className="service-image"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'brightness(0.9)',
          transition: 'transform 0.5s ease'
        }}
      />
      <div style={{
        position: 'absolute',
        top: '16px',
        right: '16px',
        background: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(10px)',
        color: '#ffd700',
        padding: '8px 16px',
        borderRadius: '20px',
        fontSize: '16px',
        fontWeight: '700',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)'
      }}>
        {servico.preco}
      </div>
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '80px',
        background: 'linear-gradient(transparent, rgba(0, 0, 0, 0.8))'
      }}></div>
    </div>

    <div style={{ padding: '24px' }}>
      <h3 style={{
        fontSize: '20px',
        fontWeight: '700',
        color: '#ffffff',
        margin: '0 0 8px 0',
        textShadow: '0 2px 4px rgba(0,0,0,0.5)'
      }}>
        {servico.nome}
      </h3>
      <p style={{
        color: '#cccccc',
        margin: '0 0 16px 0',
        fontSize: '14px',
        lineHeight: '1.5'
      }}>
        {servico.descricao}
      </p>
      
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '20px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', color: '#ffd700' }}>
          <Clock size={16} style={{ marginRight: '6px' }} />
          <span style={{ fontSize: '14px', fontWeight: '500' }}>{servico.duracao}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', color: '#ffd700' }}>
          <Star size={16} style={{ marginRight: '6px' }} fill="currentColor" />
          <span style={{ fontSize: '14px', fontWeight: '500' }}>4.8</span>
        </div>
      </div>

      <button
        onClick={() => onAgendarClick(servico)}
        className="schedule-btn"
        style={{
          ...styles.button,
          width: '100%',
          padding: '14px 20px',
          fontSize: '14px'
        }}
      >
        ✂️ Agendar Agora
      </button>
    </div>
  </div>
);

// Componente principal
const Servicos = ({ user, onLogout }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showAllServices, setShowAllServices] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const servicosDestaque = todosServicos.slice(0, 5);
  
  const filteredServicos = servicosDestaque.filter(servico =>
    servico.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    servico.descricao.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const slidesPerView = 3.8;
  const maxSlides = Math.max(0, filteredServicos.length - slidesPerView);

  const nextSlide = () => {
    if (currentSlide >= maxSlides) {
      setShowAllServices(true);
    } else {
      setCurrentSlide(prev => Math.min(prev + 2, maxSlides));
    }
  };

  const prevSlide = () => {
    setCurrentSlide(prev => Math.max(prev - 1, 0));
  };

  const abrirModal = (servico) => {
    setSelectedService(servico);
    setShowModal(true);
  };

  const fecharModal = () => {
    setShowModal(false);
    setSelectedService(null);
  };

  if (showAllServices) {
    return <TodosServicos onBack={() => setShowAllServices(false)} user={user} />;
  }

  return (
    <div style={styles.container}>
      <style jsx>{`
        .back-btn:hover {
          background: rgba(255, 215, 0, 0.25) !important;
          transform: translateX(-2px);
        }
        .service-card:hover {
          transform: translateY(-8px) scale(1.02);
          border-color: rgba(255, 215, 0, 0.5);
          box-shadow: 0 32px 80px rgba(255, 215, 0, 0.3);
        }
        .service-image:hover {
          transform: scale(1.1);
          filter: brightness(1);
        }
        .schedule-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 40px rgba(255, 215, 0, 0.5);
          background: linear-gradient(135deg, #ffed4e 0%, #ffd700 100%) !important;
        }
        input:focus {
          border-color: #ffd700 !important;
          box-shadow: 0 0 0 3px rgba(255, 215, 0, 0.2) !important;
          background: #222222 !important;
        }
      `}</style>

      <header style={styles.header}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={styles.logo}>
                <Scissors color="#000" size={24} />
              </div>
              <div>
                <h1 style={{ fontSize: '24px', fontWeight: '700', color: '#ffffff', margin: 0, textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>
                  Barbearia XXX
                </h1>
                <p style={{ fontSize: '12px', color: '#ffd700', margin: 0, fontWeight: '500' }}>
                  Premium Experience
                </p>
              </div>
            </div>

            <div style={{ flex: 1, maxWidth: '400px', margin: '0 32px' }}>
              <div style={{ position: 'relative' }}>
                <Search style={{
                  position: 'absolute',
                  left: '16px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#666666',
                  width: '20px',
                  height: '20px'
                }} />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={styles.searchInput}
                  placeholder="Buscar serviços..."
                />
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <button style={{
                padding: '12px',
                background: 'rgba(255, 215, 0, 0.15)',
                border: 'none',
                borderRadius: '12px',
                color: '#ffd700',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}>
                <Calendar size={20} />
              </button>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                background: 'rgba(255, 215, 0, 0.15)',
                borderRadius: '12px',
                color: '#ffffff',
                fontSize: '14px'
              }}>
                <User size={20} color="#ffd700" />
                <span style={{ maxWidth: '120px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {user?.email || 'Usuário'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div style={{
        position: 'relative',
        height: '50vh',
        minHeight: '300px',
        width: '100%',
        overflow: 'hidden'
      }}>
        <img 
          src="https://images.fresha.com/locations/location-profile-images/339090/2123353/4a713e18-91cd-4687-9649-2591b34de73d-TheClubBarbershop-Adria-IT-Veneto-Adria-Fresha.jpg?class=gallery-modal-large&dpr=2&watermark=true"
          alt="Interior da Barbearia Elite Barber"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            filter: 'brightness(0.7)'
          }}
        />
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0, 0, 0, 0.6)'
        }}></div>
      </div>

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 16px 64px' }}>
        <div style={{ position: 'relative' }}>
          {filteredServicos.length > slidesPerView && (
            <>
              <button
                onClick={prevSlide}
                disabled={currentSlide === 0}
                style={{
                  position: 'absolute',
                  left: '-20px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 10,
                  background: currentSlide === 0 ? '#333333' : 'linear-gradient(135deg, #ffd700 0%, #ffb347 100%)',
                  color: currentSlide === 0 ? '#666666' : '#000',
                  border: 'none',
                  padding: '16px',
                  borderRadius: '50%',
                  cursor: currentSlide === 0 ? 'not-allowed' : 'pointer',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
                  transition: 'all 0.3s ease'
                }}
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={nextSlide}
                style={{
                  position: 'absolute',
                  right: '-20px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  zIndex: 10,
                  background: 'linear-gradient(135deg, #ffd700 0%, #ffb347 100%)',
                  color: '#000',
                  border: 'none',
                  padding: '16px',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
                  transition: 'all 0.3s ease'
                }}
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          <div style={{ overflow: 'hidden', borderRadius: '20px' }}>
            <div 
              style={{ 
                display: 'flex',
                transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                gap: '32px',
                transform: `translateX(-${currentSlide * (100 / slidesPerView)}%)`,
                width: `${(filteredServicos.length / slidesPerView) * 100}%`
              }}
            >
              {filteredServicos.map((servico) => (
                <div 
                  key={servico.id} 
                  style={{
                    ...styles.serviceCard,
                    width: `${100 / filteredServicos.length * slidesPerView}%`
                  }}
                >
                  <ServiceCard servico={servico} onAgendarClick={abrirModal} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {filteredServicos.length === 0 && (
          <div style={{
            textAlign: 'center',
            padding: '64px 0',
            background: 'rgba(20, 20, 20, 0.5)',
            borderRadius: '24px',
            border: '1px solid rgba(255, 215, 0, 0.2)'
          }}>
            <Scissors size={64} color="#555555" style={{ marginBottom: '24px' }} />
            <h3 style={{ fontSize: '24px', fontWeight: '600', color: '#888888', margin: '0 0 8px 0' }}>
              Nenhum serviço encontrado
            </h3>
            <p style={{ color: '#666666', margin: 0 }}>Tente buscar por outro termo.</p>
          </div>
        )}
      </div>

      {/* Modal de Agendamento Unificado */}
      <AgendamentoModal
        show={showModal}
        servico={selectedService}
        onClose={fecharModal}
      />
    </div>
  );
};

export default Servicos;