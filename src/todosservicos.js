import React, { useState } from 'react';
import { Search, ChevronLeft, Clock, Star, Scissors, X, Calendar, MapPin, Phone, Instagram } from 'lucide-react';

const TodosServicos = ({ onBack, user }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Estados para o modal de agendamento
  const [showModal, setShowModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const todosServicos = [
    {
      id: 1,
      nome: 'Corte Masculino',
      descricao: 'Corte moderno e estiloso para homens',
      preco: 'R$ 60,00',
      duracao: '30 min',
      imagem: 'https://st2.depositphotos.com/3261171/10427/i/450/depositphotos_104273602-stock-photo-professional-barber-styling-hair-of.jpg',
      categoria: 'corte'
    },
    {
      id: 2,
      nome: 'Escova',
      descricao: 'Escova modeladora para finalização',
      preco: 'R$ 20,00',
      duracao: '20 min',
      imagem: 'https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?w=400&h=300&fit=crop',
      categoria: 'acabamento'
    },
    {
      id: 3,
      nome: 'Barba',
      descricao: 'Aparar e modelar a barba com precisão',
      preco: 'R$ 50,00',
      duracao: '20 min',
      imagem: 'https://media.istockphoto.com/id/1773270658/pt/foto/professional-hairdresser-working-with-bearded-client-in-barbershop-closeup-black-and-white.jpg?s=612x612&w=0&k=20&c=8pxiSlaIkonkkyM1uFwqfEqr76PcKZ9io_3CdArvfWg=',
      categoria: 'barba'
    },
    {
      id: 4,
      nome: 'Corte e Barba',
      descricao: 'Combo completo: corte masculino + barba',
      preco: 'R$ 65,00',
      duracao: '50 min',
      imagem: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=300&fit=crop',
      categoria: 'combo'
    },
    {
      id: 5,
      nome: 'Sobrancelha (Pinça)',
      descricao: 'Design e limpeza de sobrancelhas com pinça',
      preco: 'R$ 30,00',
      duracao: '15 min',
      imagem: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop',
      categoria: 'sobrancelha'
    },
    {
      id: 6,
      nome: 'Acabamento/Pezinho',
      descricao: 'Finalização e acabamento do corte',
      preco: 'R$ 15,00',
      duracao: '15 min',
      imagem: 'https://img.freepik.com/fotos-premium/corte-de-cabelo-masculino-cabeleireiro-barbearia-corte-de-cabelo-profissional_627545-304.jpg',
      categoria: 'acabamento'
    },
    {
      id: 7,
      nome: 'Higienização Capilar',
      descricao: 'Limpeza profunda do couro cabeludo',
      preco: 'R$ 15,00',
      duracao: '20 min',
      imagem: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?w=400&h=300&fit=crop',
      categoria: 'tratamento'
    },
    {
      id: 8,
      nome: 'Hidratação',
      descricao: 'Tratamento hidratante para cabelos',
      preco: 'R$ 25,00',
      duracao: '30 min',
      imagem: 'https://images.unsplash.com/photo-1562004760-aceed7bb0fe3?w=400&h=300&fit=crop',
      categoria: 'tratamento'
    },
    {
      id: 9,
      nome: 'Nutrição',
      descricao: 'Tratamento nutritivo para cabelos danificados',
      preco: 'R$ 30,00',
      duracao: '35 min',
      imagem: 'https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?w=400&h=300&fit=crop',
      categoria: 'tratamento'
    }
  ];

  // Funções para o modal de agendamento
  const horariosDisponiveis = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
    '11:00', '11:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
  ];

  const abrirModal = (servico) => {
    setSelectedService(servico);
    setShowModal(true);
    setSelectedDate('');
    setSelectedTime('');
  };

  const fecharModal = () => {
    setShowModal(false);
    setSelectedService(null);
    setSelectedDate('');
    setSelectedTime('');
  };

  const confirmarAgendamento = () => {
    if (!selectedDate || !selectedTime) {
      alert('Por favor, selecione uma data e horário');
      return;
    }
    alert(`Agendamento confirmado!\n\nServiço: ${selectedService.nome}\nData: ${formatarData(selectedDate)}\nHorário: ${selectedTime}\nPreço: ${selectedService.preco}`);
    fecharModal();
  };

  const formatarData = (data) => {
    const date = new Date(data);
    return date.toLocaleDateString('pt-BR');
  };

  const getDataMinima = () => {
    const hoje = new Date();
    return hoje.toISOString().split('T')[0];
  };

  const filteredServicos = todosServicos.filter(servico =>
    servico.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    servico.descricao.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{
      minHeight: '100vh',
      background: '#2a2a2a',
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    }}>
      {/* Header */}
      <header style={{
        background: '#1a1a1a',
        borderBottom: '1px solid #333',
        position: 'sticky',
        top: 0,
        zIndex: 50,
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            padding: '16px 0'
          }}>
            {/* Back Button and Title */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <button
                onClick={onBack}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 16px',
                  background: 'rgba(59, 130, 246, 0.1)',
                  border: '1px solid rgba(59, 130, 246, 0.3)',
                  borderRadius: '12px',
                  color: '#3b82f6',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(59, 130, 246, 0.2)';
                  e.target.style.transform = 'translateX(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'rgba(59, 130, 246, 0.1)';
                  e.target.style.transform = 'translateX(0)';
                }}
              >
                <ChevronLeft size={18} />
                Voltar
              </button>
              
              <div>
                <h1 style={{ 
                  fontSize: '28px', 
                  fontWeight: '700', 
                  color: '#ffffff',
                  margin: 0
                }}>
                  Serviços
                </h1>
                <p style={{ 
                  fontSize: '14px', 
                  color: '#888',
                  margin: 0
                }}>
                  Escolha o serviço desejado
                </p>
              </div>
            </div>

            {/* Search Bar */}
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
                  style={{
                    width: '100%',
                    paddingLeft: '48px',
                    paddingRight: '16px',
                    paddingTop: '12px',
                    paddingBottom: '12px',
                    background: '#333',
                    border: '1px solid #444',
                    borderRadius: '25px',
                    color: '#ffffff',
                    fontSize: '14px',
                    outline: 'none',
                    transition: 'all 0.3s ease'
                  }}
                  placeholder="Procurar serviços..."
                  onFocus={(e) => {
                    e.target.style.borderColor = '#3b82f6';
                    e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#444';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>
            </div>

            {/* User Info */}
            <div style={{ 
              background: 'rgba(59, 130, 246, 0.1)',
              padding: '8px 16px',
              borderRadius: '12px',
              color: '#3b82f6',
              fontSize: '14px'
            }}>
              {user?.email || 'Usuário'}
            </div>
          </div>
        </div>
      </header>

      {/* Services Grid */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 20px' }}>
        {filteredServicos.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '64px 0',
            background: '#333',
            borderRadius: '20px'
          }}>
            <Scissors size={64} color="#666" style={{ marginBottom: '24px' }} />
            <h3 style={{
              fontSize: '24px',
              fontWeight: '600',
              color: '#888',
              margin: '0 0 8px 0'
            }}>
              Nenhum serviço encontrado
            </h3>
            <p style={{ color: '#666', margin: 0 }}>
              Tente buscar por outro termo.
            </p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '24px'
          }}>
            {filteredServicos.map((servico) => (
              <div 
                key={servico.id} 
                style={{
                  background: '#333',
                  borderRadius: '20px',
                  overflow: 'hidden',
                  transition: 'all 0.3s ease',
                  border: '1px solid #444'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(0, 0, 0, 0.4)';
                  e.currentTarget.style.borderColor = '#555';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = '#444';
                }}
              >
                {/* Service Image */}
                <div style={{ 
                  position: 'relative', 
                  height: '200px', 
                  overflow: 'hidden'
                }}>
                  <img 
                    src={servico.imagem} 
                    alt={servico.nome}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover'
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    background: 'rgba(0, 0, 0, 0.8)',
                    color: '#3b82f6',
                    padding: '6px 12px',
                    borderRadius: '20px',
                    fontSize: '14px',
                    fontWeight: '600'
                  }}>
                    {servico.preco}
                  </div>
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '60px',
                    background: 'linear-gradient(transparent, rgba(0, 0, 0, 0.7))'
                  }}></div>
                </div>

                {/* Service Info */}
                <div style={{ padding: '20px' }}>
                  <h3 style={{
                    fontSize: '20px',
                    fontWeight: '600',
                    color: '#ffffff',
                    margin: '0 0 8px 0'
                  }}>
                    {servico.nome}
                  </h3>
                  <p style={{
                    color: '#ccc',
                    margin: '0 0 16px 0',
                    fontSize: '14px',
                    lineHeight: '1.4'
                  }}>
                    {servico.descricao}
                  </p>
                  
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '16px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', color: '#3b82f6' }}>
                      <Clock size={14} style={{ marginRight: '4px' }} />
                      <span style={{ fontSize: '12px' }}>{servico.duracao}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', color: '#fbbf24' }}>
                      <Star size={14} style={{ marginRight: '4px' }} fill="currentColor" />
                      <span style={{ fontSize: '12px' }}>4.8</span>
                    </div>
                  </div>

                  <button
                    onClick={() => abrirModal(servico)}
                    style={{
                      width: '100%',
                      background: '#fbbf24',
                      color: '#000000',
                      border: 'none',
                      padding: '12px 16px',
                      borderRadius: '12px',
                      fontSize: '14px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = '#f59e0b';
                      e.target.style.transform = 'translateY(-1px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = '#fbbf24';
                      e.target.style.transform = 'translateY(0)';
                    }}
                  >
                    ⭐ AGENDAR AGORA
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal de Agendamento */}
      {showModal && (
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
            background: '#2a2a2a',
            borderRadius: '24px',
            width: '100%',
            maxWidth: '500px',
            maxHeight: '90vh',
            overflow: 'auto',
            border: '1px solid #444'
          }}>
            {/* Header do Modal */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '24px',
              borderBottom: '1px solid #444'
            }}>
              <div>
                <h2 style={{
                  fontSize: '24px',
                  fontWeight: '700',
                  color: '#ffffff',
                  margin: '0 0 4px 0'
                }}>
                  Agendar Serviço
                </h2>
                <p style={{
                  fontSize: '14px',
                  color: '#888',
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
                  justifyContent: 'center'
                }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Conteúdo do Modal */}
            <div style={{ padding: '24px' }}>
              {/* Informações do Serviço */}
              {selectedService && (
                <div style={{
                  background: '#333',
                  borderRadius: '16px',
                  padding: '20px',
                  marginBottom: '24px',
                  border: '1px solid #444'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <img 
                      src={selectedService.imagem} 
                      alt={selectedService.nome}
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
                        {selectedService.nome}
                      </h3>
                      <p style={{
                        fontSize: '14px',
                        color: '#ccc',
                        margin: '0 0 8px 0'
                      }}>
                        {selectedService.descricao}
                      </p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                        <span style={{
                          fontSize: '16px',
                          fontWeight: '600',
                          color: '#3b82f6'
                        }}>
                          {selectedService.preco}
                        </span>
                        <div style={{ display: 'flex', alignItems: 'center', color: '#888' }}>
                          <Clock size={14} style={{ marginRight: '4px' }} />
                          <span style={{ fontSize: '12px' }}>{selectedService.duracao}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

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
                    background: '#333',
                    border: '1px solid #444',
                    borderRadius: '12px',
                    color: '#ffffff',
                    fontSize: '14px',
                    outline: 'none'
                  }}
                />
              </div>

              {/* Seleção de Horário */}
              <div style={{ marginBottom: '24px' }}>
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
                  gridTemplateColumns: 'repeat(auto-fit, minmax(80px, 1fr))',
                  gap: '8px'
                }}>
                  {horariosDisponiveis.map((horario) => (
                    <button
                      key={horario}
                      onClick={() => setSelectedTime(horario)}
                      style={{
                        padding: '10px 8px',
                        background: selectedTime === horario ? '#3b82f6' : '#333',
                        border: selectedTime === horario ? '1px solid #3b82f6' : '1px solid #444',
                        borderRadius: '8px',
                        color: selectedTime === horario ? '#ffffff' : '#ccc',
                        fontSize: '12px',
                        fontWeight: '500',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      {horario}
                    </button>
                  ))}
                </div>
              </div>

              {/* Informações da Barbearia */}
              <div style={{
                background: '#333',
                borderRadius: '16px',
                padding: '20px',
                marginBottom: '24px',
                border: '1px solid #444'
              }}>
                <h4 style={{
                  fontSize: '16px',
                  fontWeight: '600',
                  color: '#ffffff',
                  margin: '0 0 12px 0'
                }}>
                  Informações da Barbearia
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', color: '#ccc' }}>
                    <MapPin size={14} style={{ marginRight: '8px' }} />
                    <span style={{ fontSize: '14px' }}>Rua das Flores, 123 - Centro</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', color: '#ccc' }}>
                    <Phone size={14} style={{ marginRight: '8px' }} />
                    <span style={{ fontSize: '14px' }}>(11) 99999-9999</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', color: '#ccc' }}>
                    <Instagram size={14} style={{ marginRight: '8px' }} />
                    <span style={{ fontSize: '14px' }}>@barbeariamoderna</span>
                  </div>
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
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  Cancelar
                </button>
                <button
                  onClick={confirmarAgendamento}
                  disabled={!selectedDate || !selectedTime}
                  style={{
                    flex: 2,
                    padding: '14px 16px',
                    background: (!selectedDate || !selectedTime) ? '#666' : '#3b82f6',
                    border: 'none',
                    borderRadius: '12px',
                    color: '#ffffff',
                    fontSize: '14px',
                    fontWeight: '600',
                    cursor: (!selectedDate || !selectedTime) ? 'not-allowed' : 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                >
                  Confirmar Agendamento
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TodosServicos;