import './index.css'
import React, { useState, type ChangeEvent, type FormEvent } from 'react';

interface Product {
  id: number;
  name: string;
  price: string;
  category: string;
  description: string;
  extraField: string;
}

const App: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    description: '',
    extraField: ''
  });

  const [productList, setProductList] = useState<Product[]>([]);
  const [errors, setErrors] = useState<Partial<Record<keyof Product, string>>>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof Product]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Partial<Record<keyof Product, string>> = {};
    if (!formData.name) newErrors.name = 'O nome é obrigatório';
    if (!formData.price || Number(formData.price) <= 0) newErrors.price = 'Preço inválido';
    if (!formData.category) newErrors.category = 'Selecione uma categoria';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const newProduct: Product = { ...formData, id: Date.now() };
      setProductList(prev => [newProduct, ...prev]);
      setFormData({ name: '', price: '', category: '', description: '', extraField: '' });
    }
  };

  const removeProduct = (id: number) => {
    setProductList(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 flex justify-center items-start font-sans">
      
      {/* CONTAINER PRINCIPAL LADO A LADO */}
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        {/* COLUNA ESQUERDA: FORMULÁRIO */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 sticky top-12">
          <h2 className="text-2xl font-extrabold mb-6 text-gray-800 flex items-center gap-2">
            <span>📦</span> Novo Produto
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-600 mb-1">Nome do Produto</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full rounded-xl border p-3 outline-none transition ${
                  errors.name ? 'border-red-500 ring-2 ring-red-100' : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
                }`}
                placeholder="Ex: Teclado Mecânico"
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-600 mb-1">Preço (R$)</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className={`w-full rounded-xl border p-3 outline-none transition ${
                    errors.price ? 'border-red-500 ring-2 ring-red-100' : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
                  }`}
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-600 mb-1">Categoria</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className={`w-full rounded-xl border p-3 outline-none transition ${
                    errors.category ? 'border-red-500 ring-2 ring-red-100' : 'border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100'
                  }`}
                >
                  <option value="">Selecione...</option>
                  <option value="Eletrônicos">Eletrônicos</option>
                  <option value="Roupas">Roupas</option>
                  <option value="Alimentos">Alimentos</option>
                </select>
              </div>
            </div>

            {/* Campos Dinâmicos */}
            {formData.category === 'Eletrônicos' && (
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                <label className="block text-sm font-bold text-blue-700 mb-1">Voltagem</label>
                <select 
                  name="extraField" 
                  value={formData.extraField}
                  onChange={handleChange}
                  className="w-full rounded-lg border-gray-200 border p-2 focus:ring-2 focus:ring-blue-300 outline-none"
                >
                  <option value="">Selecione...</option>
                  <option value="110v">110V</option>
                  <option value="220v">220V</option>
                  <option value="Bivolt">Bivolt</option>
                </select>
              </div>
            )}

            {formData.category === 'Roupas' && (
              <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
                <label className="block text-sm font-bold text-purple-700 mb-1">Tamanho</label>
                <input
                  type="text"
                  name="extraField"
                  value={formData.extraField}
                  placeholder="Ex: M, G, 42"
                  onChange={handleChange}
                  className="w-full rounded-lg border-gray-200 border p-2 focus:ring-2 focus:ring-purple-300 outline-none"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-bold text-gray-600 mb-1">Descrição</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={2}
                className="w-full rounded-xl border border-gray-300 p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Breve descrição..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 transition-all shadow-lg active:scale-[0.98]"
            >
              Cadastrar Produto
            </button>
          </form>
        </div>

        {/* COLUNA DIREITA: LISTAGEM */}
        <div className="w-full">
          <h3 className="text-xl font-black text-gray-400 mb-6 uppercase tracking-tighter flex justify-between items-center">
            Produtos Cadastrados
            <span className="bg-gray-200 text-gray-600 text-xs py-1 px-3 rounded-full">{productList.length}</span>
          </h3>
          
          <div className="space-y-4">
            {productList.length === 0 ? (
              <div className="bg-gray-100 border-2 border-dashed border-gray-200 rounded-2xl p-12 text-center">
                <p className="text-gray-400 font-medium">Sua lista está vazia.</p>
              </div>
            ) : (
              productList.map((product) => (
                <div 
                  key={product.id} 
                  className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center group hover:border-indigo-300 transition-all"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-lg font-bold text-gray-800">{product.name}</h4>
                      <span className="bg-gray-100 text-gray-500 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                        {product.category}
                      </span>
                    </div>
                    
                    {product.extraField && (
                      <p className="text-indigo-600 text-xs font-bold mt-1 uppercase">
                        Especificação: {product.extraField}
                      </p>
                    )}
                    <p className="text-gray-500 text-sm mt-1 line-clamp-1 italic">{product.description}</p>
                  </div>

                  <div className="text-right ml-4">
                    <div className="text-xl font-black text-green-600">
                      R$ {parseFloat(product.price).toFixed(2)}
                    </div>
                    <button 
                      onClick={() => removeProduct(product.id)}
                      className="text-gray-300 hover:text-red-500 text-[10px] font-bold transition uppercase tracking-widest"
                    >
                      Remover
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default App;