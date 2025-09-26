
/*
FelixTopOfertas - Product showcase with secret admin panel, dark mode, stars effect, secure login, editable logo, admin-controlled product management, and reset site
*/

import React, { useState, useEffect } from 'react';

export default function FelixTopOfertas() {
  const [products, setProducts] = useState(() => JSON.parse(localStorage.getItem('products')) || [
    { id: 1, name: 'Fone de Ouvido Bluetooth', price: 'R$ 79,90', image: 'https://placehold.co/200x200?text=Fone', url: 'https://example.com/fone' },
    { id: 2, name: 'Smartwatch Fitness', price: 'R$ 149,90', image: 'https://placehold.co/200x200?text=Relógio', url: 'https://example.com/relogio' },
    { id: 3, name: 'Câmera de Segurança Wi-Fi', price: 'R$ 199,90', image: 'https://placehold.co/200x200?text=Câmera', url: 'https://example.com/camera' }
  ]);

  const [darkMode, setDarkMode] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [password, setPassword] = useState(() => localStorage.getItem('adminPassword') || '1234');
  const [inputPassword, setInputPassword] = useState('');
  const [alerts, setAlerts] = useState([]);
  const [logo, setLogo] = useState(() => localStorage.getItem('siteLogo') || 'https://placehold.co/240x240?text=FelixTop');

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    const interval = setInterval(() => {
      const star = document.createElement('div');
      star.className = 'star';
      star.style.left = Math.random() * window.innerWidth + 'px';
      document.body.appendChild(star);
      setTimeout(() => star.remove(), 4000);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === 'L') {
        setShowAdmin(true);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const addAlert = (message) => {
    const id = Date.now();
    setAlerts((prev) => [...prev, { id, message }]);
    setTimeout(() => setAlerts((prev) => prev.filter((alert) => alert.id !== id)), 3000);
  };

  const addProduct = (product) => {
    setProducts([...products, { id: Date.now(), ...product }]);
    addAlert('Produto adicionado com sucesso!');
  };

  const removeProduct = (id) => {
    if (window.confirm('Tem certeza que deseja remover este produto?')) {
      setProducts(products.filter(p => p.id !== id));
      addAlert('Produto removido com sucesso!');
    }
  };

  const changePassword = (newPass) => {
    setPassword(newPass);
    localStorage.setItem('adminPassword', newPass);
    addAlert('Senha alterada com sucesso!');
  };

  const changeLogo = (newLogo) => {
    setLogo(newLogo);
    localStorage.setItem('siteLogo', newLogo);
    addAlert('Logo alterada com sucesso!');
  };

  const resetSite = () => {
    if (window.confirm('Tem certeza que deseja restaurar o site para o padrão? Isso apagará todos os produtos e configurações!')) {
      localStorage.removeItem('products');
      localStorage.removeItem('adminPassword');
      localStorage.removeItem('siteLogo');
      window.location.reload();
    }
  };

  return (
    <div className={`${darkMode ? 'dark bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'} min-h-screen flex items-center justify-center p-6`}>
      <div className="w-full max-w-5xl">
        <div className="bg-white dark:bg-gray-800 shadow-2xl rounded-2xl p-6 sm:p-8 relative overflow-hidden">

          <div className="absolute top-4 right-4 space-y-2 z-50">
            {alerts.map((alert) => (
              <div key={alert.id} className="bg-green-500 text-white px-4 py-2 rounded-md shadow-md animate-fade-in-down">
                {alert.message}
              </div>
            ))}
          </div>

          <header className="flex flex-col items-center text-center">
            <img src={logo} alt="logo" className="w-28 h-28 rounded-full ring-4 ring-indigo-50 shadow-md" />
            <h1 className="mt-4 text-2xl font-extrabold">FelixTopOfertas</h1>
            <p className="mt-1 text-sm max-w-[26rem]">Ofertas imperdíveis em um só lugar — economize hoje!</p>
            <p className="mt-3 text-sm">Seleção especial de produtos com preços incríveis. Aproveite!</p>
          </header>

          <div className="mt-4 flex justify-center">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-4 py-2 rounded-md bg-indigo-600 text-white text-sm"
            >
              {darkMode ? 'Modo Claro' : 'Modo Escuro'}
            </button>
          </div>

          <main className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product.id} className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl p-4 shadow-sm hover:shadow-lg transition-transform hover:scale-[1.02] flex flex-col">
                <img src={product.image} alt={product.name} className="w-full h-40 object-cover rounded-lg" />
                <div className="mt-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-sm font-bold">{product.name}</h2>
                    <p className="text-indigo-600 font-semibold mt-1">{product.price}</p>
                  </div>
                  <a href={product.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-center px-4 py-2 rounded-md bg-indigo-600 text-white text-sm font-medium">Comprar</a>
                </div>
              </div>
            ))}
          </main>

          {showAdmin && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-2xl w-full max-w-md">
                {!loggedIn ? (
                  <div>
                    <h2 className="text-lg font-bold mb-4">🔐 Login Admin</h2>
                    <input
                      type="password"
                      value={inputPassword}
                      onChange={(e) => setInputPassword(e.target.value)}
                      className="w-full p-2 mb-4 border rounded-md dark:bg-gray-700"
                      placeholder="Digite a senha"
                    />
                    <button
                      onClick={() => {
                        if (inputPassword === password) {
                          setLoggedIn(true);
                          setInputPassword('');
                        } else {
                          addAlert('Senha incorreta!');
                        }
                      }}
                      className="w-full bg-indigo-600 text-white px-4 py-2 rounded-md"
                    >
                      Entrar
                    </button>
                  </div>
                ) : (
                  <div>
                    <h2 className="text-lg font-bold mb-4">⚙️ Painel Admin</h2>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        const form = e.target;
                        addProduct({
                          name: form.name.value,
                          price: form.price.value,
                          image: form.image.value,
                          url: form.url.value
                        });
                        form.reset();
                      }}
                      className="space-y-2 mb-4"
                    >
                      <input name="name" placeholder="Nome do produto" className="w-full p-2 border rounded-md dark:bg-gray-700" />
                      <input name="price" placeholder="Preço" className="w-full p-2 border rounded-md dark:bg-gray-700" />
                      <input name="image" placeholder="URL da imagem" className="w-full p-2 border rounded-md dark:bg-gray-700" />
                      <input name="url" placeholder="Link de compra" className="w-full p-2 border rounded-md dark:bg-gray-700" />
                      <button type="submit" className="w-full bg-green-600 text-white px-4 py-2 rounded-md">Adicionar Produto</button>
                    </form>

                    <div className="space-y-2 mb-4">
                      <h3 className="font-semibold">Remover Produtos</h3>
                      {products.map(product => (
                        <div key={product.id} className="flex justify-between items-center border-b border-gray-200 dark:border-gray-600 p-1">
                          <span>{product.name}</span>
                          <button onClick={() => removeProduct(product.id)} className="bg-red-600 text-white px-2 py-1 rounded-md text-xs">Remover</button>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2 mb-4">
                      <h3 className="font-semibold">Alterar Senha</h3>
                      <input
                        type="password"
                        placeholder="Nova senha"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            changePassword(e.target.value);
                            e.target.value = '';
                          }
                        }}
                        className="w-full p-2 border rounded-md dark:bg-gray-700"
                      />
                    </div>

                    <div className="space-y-2 mb-4">
                      <h3 className="font-semibold">Alterar Logo</h3>
                      <input
                        type="text"
                        placeholder="URL da nova logo"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            changeLogo(e.target.value);
                            e.target.value = '';
                          }
                        }}
                        className="w-full p-2 border rounded-md dark:bg-gray-700"
                      />
                    </div>

                    <button onClick={resetSite} className="w-full bg-yellow-600 text-white px-4 py-2 rounded-md mb-2">Restaurar Padrão</button>
                    <button onClick={() => setShowAdmin(false)} className="w-full bg-red-600 text-white px-4 py-2 rounded-md">Fechar Painel</button>
                  </div>
                )}
              </div>
            </div>
          )}

          <footer className="mt-10 text-center text-xs opacity-80">
            <div>© {new Date().getFullYear()} FelixTopOfertas — Todos os direitos reservados</div>
          </footer>
        </div>
      </div>

      <style jsx>{`
        .star {
          position: fixed;
          top: -10px;
          width: 2px;
          height: 20px;
          background: white;
          animation: fall 4s linear forwards;
          opacity: 0.8;
        }
        @keyframes fall {
          to {
            transform: translateY(100vh);
            opacity: 0;
          }
        }
        .animate-fade-in-down {
          animation: fadeInDown 0.3s ease-out;
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
