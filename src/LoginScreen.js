import React, { useState } from 'react';
import { Eye, EyeOff, Mail, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function LoginScreen({ onLogin }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validatePassword = (password) => {
    return password.length >= 6;
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    
    if (value && !validateEmail(value)) {
      setEmailError('Por favor, insira um endereço de e-mail válido');
    } else {
      setEmailError('');
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    
    if (value && !validatePassword(value)) {
      setPasswordError('A senha deve ter pelo menos 6 caracteres');
    } else {
      setPasswordError('');
    }
  };

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    
    let hasErrors = false;
    
    if (!email) {
      setEmailError('E-mail é obrigatório');
      hasErrors = true;
    } else if (!validateEmail(email)) {
      setEmailError('Por favor, insira um endereço de e-mail válido');
      hasErrors = true;
    }
    
    if (!password) {
      setPasswordError('Senha é obrigatória');
      hasErrors = true;
    } else if (!validatePassword(password)) {
      setPasswordError('A senha deve ter pelo menos 6 caracteres');
      hasErrors = true;
    }
    
    if (hasErrors) return;
    
    setIsLoading(true);
    
    try {
      // Simular chamada para API de login
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Login realizado com sucesso:', { email, password, rememberMe });
      
      // Criar objeto do usuário
      const userData = {
        email: email,
        name: email.split('@')[0], // Usar parte do email como nome
      };
      
      // Chamar função de login do App.js
      onLogin(userData);
      
      // Navegar para a página de serviços
      navigate('/servicos');
      
      // Limpar os campos do formulário
      setEmail('');
      setPassword('');
      setRememberMe(false);
      
    } catch (error) {
      console.error('Erro no login:', error);
      alert('Erro no login. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    
    try {
      // Simular login com Google
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log('Login com Google realizado');
      
      // Criar objeto do usuário para login com Google
      const userData = {
        email: 'usuario@gmail.com', // Simular email do Google
        name: 'Usuário Google',
      };
      
      // Chamar função de login do App.js
      onLogin(userData);
      
      // Navegar para a página de serviços
      navigate('/servicos');
      
    } catch (error) {
      console.error('Erro no login com Google:', error);
      alert('Erro no login com Google. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  // Adicionar keyframes CSS - DEVE estar antes de qualquer return condicional
  React.useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideUp {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      @keyframes pulse {
        0%, 100% {
          transform: scale(1);
        }
        50% {
          transform: scale(1.05);
        }
      }
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // Estilos CSS-in-JS
  const styles = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#ffffff',
      padding: '20px',
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    card: {
      background: '#ffffff',
      borderRadius: '24px',
      padding: '40px',
      width: '100%',
      maxWidth: '420px',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1), 0 6px 20px rgba(0, 0, 0, 0.05)',
      border: '1px solid #e5e7eb',
      animation: 'slideUp 0.6s ease-out',
      margin: '0 auto',
    },
    header: {
      textAlign: 'center',
      marginBottom: '32px',
    },
    icon: {
      width: '64px',
      height: '64px',
      background: '#f8fafc',
      border: '2px solid #e2e8f0',
      borderRadius: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 24px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
      animation: 'pulse 2s infinite',
    },
    title: {
      fontSize: '28px',
      fontWeight: '700',
      color: '#1f2937',
      marginBottom: '8px',
    },
    subtitle: {
      color: '#64748b',
      fontSize: '16px',
      fontWeight: '400',
    },
    formGroup: {
      marginBottom: '24px',
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    },
    label: {
      display: 'block',
      fontSize: '14px',
      fontWeight: '600',
      color: '#374151',
      marginBottom: '8px',
      width: '100%',
      textAlign: 'left',
    },
    inputWrapper: {
      position: 'relative',
      width: '100%',
      display: 'flex',
      justifyContent: 'center',
    },
    input: {
      width: '100%',
      padding: '16px 16px 16px 48px',
      border: '2px solid #f1f5f9',
      borderRadius: '12px',
      fontSize: '16px',
      transition: 'all 0.3s ease',
      background: '#ffffff',
      outline: 'none',
      color: '#374151',
    },
    inputFocus: {
      borderColor: '#3b82f6',
      background: '#ffffff',
      boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)',
    },
    inputError: {
      borderColor: '#ef4444',
      background: '#fef2f2',
    },
    inputIcon: {
      position: 'absolute',
      left: '16px',
      top: '50%',
      transform: 'translateY(-50%)',
      width: '20px',
      height: '20px',
      color: '#6b7280',
      transition: 'color 0.3s ease',
    },
    passwordToggle: {
      position: 'absolute',
      right: '16px',
      top: '50%',
      transform: 'translateY(-50%)',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      color: '#6b7280',
      transition: 'color 0.3s ease',
      padding: '4px',
    },
    errorMessage: {
      color: '#ef4444',
      fontSize: '14px',
      marginTop: '6px',
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
    },
    formOptions: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '24px',
      width: '100%',
    },
    checkboxWrapper: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    checkbox: {
      width: '18px',
      height: '18px',
      accentColor: '#3b82f6',
    },
    checkboxLabel: {
      fontSize: '14px',
      color: '#374151',
      cursor: 'pointer',
    },
    forgotLink: {
      color: '#3b82f6',
      textDecoration: 'none',
      fontSize: '14px',
      fontWeight: '500',
      transition: 'color 0.3s ease',
    },
    loginButton: {
      width: '100%',
      background: '#1f2937',
      color: 'white',
      border: 'none',
      padding: '16px',
      borderRadius: '12px',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 12px rgba(31, 41, 55, 0.2)',
      marginBottom: '24px',
    },
    loginButtonHover: {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 20px rgba(31, 41, 55, 0.3)',
      background: '#374151',
    },
    loginButtonDisabled: {
      opacity: '0.7',
      cursor: 'not-allowed',
    },
    loadingSpinner: {
      display: 'inline-block',
      width: '20px',
      height: '20px',
      border: '2px solid #ffffff',
      borderRadius: '50%',
      borderTopColor: 'transparent',
      animation: 'spin 1s ease-in-out infinite',
      marginRight: '8px',
    },
    divider: {
      position: 'relative',
      textAlign: 'center',
      margin: '24px 0',
    },
    dividerLine: {
      position: 'absolute',
      top: '50%',
      left: '0',
      right: '0',
      height: '1px',
      background: '#e5e7eb',
    },
    dividerText: {
      background: '#ffffff',
      color: '#6b7280',
      padding: '0 16px',
      fontSize: '14px',
      position: 'relative',
    },
    googleButton: {
      width: '100%',
      background: '#ffffff',
      color: '#374151',
      border: '2px solid #f1f5f9',
      padding: '16px',
      borderRadius: '12px',
      fontSize: '16px',
      fontWeight: '500',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '12px',
      transition: 'all 0.3s ease',
      marginBottom: '24px',
    },
    googleButtonHover: {
      background: '#f8fafc',
      borderColor: '#e2e8f0',
      transform: 'translateY(-1px)',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
    },
    signupLink: {
      textAlign: 'center',
      color: '#6b7280',
      fontSize: '14px',
    },
    signupLinkAnchor: {
      color: '#3b82f6',
      textDecoration: 'none',
      fontWeight: '600',
      transition: 'color 0.3s ease',
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.icon}>
            <Lock color="#6b7280" size={28} />
          </div>
          <h1 style={styles.title}>Bem-vindo de volta!</h1>
          <p style={styles.subtitle}>Entre na sua conta</p>
        </div>

        {/* Form */}
        <div onSubmit={handleSubmit}>
          {/* Email Field */}
          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="email">
              Endereço de e-mail
            </label>
            <div style={styles.inputWrapper}>
              <input
                id="email"
                type="email"
                value={email}
                onChange={handleEmailChange}
                style={{
                  ...styles.input,
                  ...(emailError ? styles.inputError : {}),
                }}
                placeholder="seu@exemplo.com"
                autoComplete="email"
              />
              <Mail style={styles.inputIcon} />
            </div>
            {emailError && (
              <div style={styles.errorMessage}>
                ⚠️ {emailError}
              </div>
            )}
          </div>

          {/* Password Field */}
          <div style={styles.formGroup}>
            <label style={styles.label} htmlFor="password">
              Senha
            </label>
            <div style={styles.inputWrapper}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={handlePasswordChange}
                style={{
                  ...styles.input,
                  ...(passwordError ? styles.inputError : {}),
                }}
                placeholder="••••••••"
                autoComplete="current-password"
              />
              <Lock style={styles.inputIcon} />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.passwordToggle}
                aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {passwordError && (
              <div style={styles.errorMessage}>
                ⚠️ {passwordError}
              </div>
            )}
          </div>

          {/* Options */}
          <div style={styles.formOptions}>
            <div style={styles.checkboxWrapper}>
              <input
                id="remember-me"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={styles.checkbox}
              />
              <label htmlFor="remember-me" style={styles.checkboxLabel}>
                Lembrar de mim
              </label>
            </div>
            <a href="#" style={styles.forgotLink}>
              Esqueceu a senha?
            </a>
          </div>

          {/* Submit Button */}
          <button 
            type="button"
            onClick={handleSubmit}
            style={{
              ...styles.loginButton,
              ...(isLoading ? styles.loginButtonDisabled : {}),
            }}
            disabled={isLoading}
            onMouseEnter={(e) => {
              if (!isLoading) {
                Object.assign(e.target.style, styles.loginButtonHover);
              }
            }}
            onMouseLeave={(e) => {
              if (!isLoading) {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 12px rgba(31, 41, 55, 0.2)';
                e.target.style.background = '#1f2937';
              }
            }}
          >
            {isLoading ? (
              <>
                <span style={styles.loadingSpinner}></span>
                Entrando...
              </>
            ) : (
              'Entrar'
            )}
          </button>
        </div>

        {/* Divider */}
        <div style={styles.divider}>
          <div style={styles.dividerLine}></div>
          <span style={styles.dividerText}>Ou continue com</span>
        </div>

        {/* Google Login */}
        <button 
          type="button"
          onClick={handleGoogleLogin}
          style={{
            ...styles.googleButton,
            ...(isLoading ? styles.loginButtonDisabled : {}),
          }}
          disabled={isLoading}
          onMouseEnter={(e) => {
            if (!isLoading) {
              Object.assign(e.target.style, styles.googleButtonHover);
            }
          }}
          onMouseLeave={(e) => {
            if (!isLoading) {
              e.target.style.background = '#ffffff';
              e.target.style.borderColor = '#f1f5f9';
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24">
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
          {isLoading ? 'Entrando...' : 'Entrar com Google'}
        </button>

        {/* Signup Link */}
        <div style={styles.signupLink}>
          Não tem uma conta?{' '}
          <a href="#" style={styles.signupLinkAnchor}>
            Cadastre-se
          </a>
        </div>
      </div>
    </div>
  );
}