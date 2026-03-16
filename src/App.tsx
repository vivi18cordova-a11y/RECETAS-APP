import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Truck, 
  Plus, 
  LogOut, 
  Lock, 
  Unlock, 
  Search,
  ChefHat,
  Utensils,
  Users,
  TrendingUp
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Recipe, Provider, View, Ingredient } from './types';
import { supabase } from './supabaseClient';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [providers, setProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);
  const [showRecipeModal, setShowRecipeModal] = useState(false);
  const [showProviderModal, setShowProviderModal] = useState(false);

  // Login State
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      fetchData();
    }
  }, [isAuthenticated]);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch Recipes with Ingredients
      const { data: recipesData, error: recipesError } = await supabase
        .from('recipes')
        .select(`
          *,
          ingredients (*)
        `);
      
      if (recipesError) throw recipesError;
      setRecipes(recipesData || []);

      // Fetch Providers
      const { data: providersData, error: providersError } = await supabase
        .from('providers')
        .select('*');
      
      if (providersError) throw providersError;
      setProviders(providersData || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) return;

    // Simple mock auth
    if (username === 'admin' && password === '1234') {
      setIsAuthenticated(true);
      setAttempts(0);
    } else {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      if (newAttempts >= 4) {
        setIsLocked(true);
      }
    }
  };

  const handleUnlock = () => {
    setIsLocked(false);
    setAttempts(0);
    setUsername('');
    setPassword('');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#f5f5f0] flex items-center justify-center p-4 font-serif">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 rounded-[32px] shadow-xl w-full max-w-md border border-black/5"
        >
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-[#5A5A40] rounded-full mb-4">
              <ChefHat className="text-white w-8 h-8" />
            </div>
            <h1 className="text-3xl font-bold text-[#1a1a1a] mb-2">CulinaHub</h1>
            <p className="text-[#5A5A40]/60 italic">Gestión Gastronómica Profesional</p>
          </div>

          {isLocked ? (
            <div className="text-center space-y-6">
              <div className="p-4 bg-red-50 border border-red-100 rounded-2xl">
                <Lock className="w-12 h-12 text-red-500 mx-auto mb-2" />
                <p className="text-red-700 font-medium">Aplicación Bloqueada</p>
                <p className="text-red-600 text-sm">Demasiados intentos fallidos.</p>
              </div>
              <button
                onClick={handleUnlock}
                className="w-full py-4 bg-[#5A5A40] text-white rounded-full font-medium hover:bg-[#4A4A30] transition-colors flex items-center justify-center gap-2"
              >
                <Unlock className="w-5 h-5" />
                Desbloquear Acceso
              </button>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#1a1a1a] mb-2 ml-1">Usuario</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-5 py-3 rounded-2xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 bg-gray-50/50"
                  placeholder="admin"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1a1a1a] mb-2 ml-1">Contraseña</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-5 py-3 rounded-2xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-[#5A5A40]/20 bg-gray-50/50"
                  placeholder="••••"
                  required
                />
              </div>
              {attempts > 0 && (
                <p className="text-red-500 text-sm text-center italic">
                  Intentos restantes: {4 - attempts}
                </p>
              )}
              <button
                type="submit"
                className="w-full py-4 bg-[#5A5A40] text-white rounded-full font-medium hover:bg-[#4A4A30] transition-all transform active:scale-95"
              >
                Iniciar Sesión
              </button>
            </form>
          )}
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f0] flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-black/5 flex flex-col">
        <div className="p-8">
          <div className="flex items-center gap-3 mb-8">
            <ChefHat className="text-[#5A5A40] w-8 h-8" />
            <span className="text-xl font-bold font-serif">CulinaHub</span>
          </div>
          
          <nav className="space-y-2">
            <NavItem 
              icon={<LayoutDashboard />} 
              label="Dashboard" 
              active={currentView === 'dashboard'} 
              onClick={() => setCurrentView('dashboard')} 
            />
            <NavItem 
              icon={<Utensils />} 
              label="Recetas" 
              active={currentView === 'recipes'} 
              onClick={() => setCurrentView('recipes')} 
            />
            <NavItem 
              icon={<BookOpen />} 
              label="Biblioteca" 
              active={currentView === 'library'} 
              onClick={() => setCurrentView('library')} 
            />
            <NavItem 
              icon={<Truck />} 
              label="Proveedores" 
              active={currentView === 'providers'} 
              onClick={() => setCurrentView('providers')} 
            />
          </nav>
        </div>

        <div className="mt-auto p-8">
          <button 
            onClick={() => setIsAuthenticated(false)}
            className="flex items-center gap-3 text-red-500 hover:text-red-600 font-medium transition-colors w-full"
          >
            <LogOut className="w-5 h-5" />
            Cerrar Sesión
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-bold font-serif text-[#1a1a1a]">
              {currentView === 'dashboard' && 'Panel de Control'}
              {currentView === 'recipes' && 'Gestión de Recetas'}
              {currentView === 'library' && 'Biblioteca de Sabores'}
              {currentView === 'providers' && 'Red de Proveedores'}
            </h2>
            <p className="text-[#5A5A40]/60 italic">Bienvenido de nuevo, Chef</p>
          </div>

          <div className="flex gap-4">
            {currentView === 'recipes' && (
              <button 
                onClick={() => setShowRecipeModal(true)}
                className="bg-[#5A5A40] text-white px-6 py-3 rounded-full flex items-center gap-2 hover:bg-[#4A4A30] transition-all shadow-lg shadow-[#5A5A40]/20"
              >
                <Plus className="w-5 h-5" />
                Nueva Receta
              </button>
            )}
            {currentView === 'providers' && (
              <button 
                onClick={() => setShowProviderModal(true)}
                className="bg-[#5A5A40] text-white px-6 py-3 rounded-full flex items-center gap-2 hover:bg-[#4A4A30] transition-all shadow-lg shadow-[#5A5A40]/20"
              >
                <Plus className="w-5 h-5" />
                Nuevo Proveedor
              </button>
            )}
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#5A5A40]"></div>
              </div>
            ) : (
              <>
                {currentView === 'dashboard' && <Dashboard recipes={recipes} providers={providers} />}
                {currentView === 'recipes' && <RecipeGrid recipes={recipes} />}
                {currentView === 'library' && <RecipeLibrary recipes={recipes} />}
                {currentView === 'providers' && <ProviderList providers={providers} />}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Modals */}
      {showRecipeModal && (
        <RecipeModal 
          onClose={() => setShowRecipeModal(false)} 
          onSave={async (r) => {
            try {
              const { data: recipeData, error: recipeError } = await supabase
                .from('recipes')
                .insert([{
                  title: r.title,
                  description: r.description,
                  instructions: r.instructions || '',
                  category: r.category,
                  prep_time: r.prep_time,
                  image_url: r.image_url
                }])
                .select()
                .single();

              if (recipeError) throw recipeError;

              if (r.ingredients && r.ingredients.length > 0) {
                const ingredientsToInsert = r.ingredients.map(ing => ({
                  recipe_id: recipeData.id,
                  name: ing.name,
                  quantity: ing.quantity,
                  unit: ing.unit
                }));

                const { error: ingError } = await supabase
                  .from('ingredients')
                  .insert(ingredientsToInsert);
                
                if (ingError) throw ingError;
              }

              fetchData();
              setShowRecipeModal(false);
            } catch (error) {
              console.error('Error saving recipe:', error);
            }
          }} 
        />
      )}
      {showProviderModal && (
        <ProviderModal 
          onClose={() => setShowProviderModal(false)} 
          onSave={async (p) => {
            try {
              const { error } = await supabase
                .from('providers')
                .insert([{
                  name: p.name,
                  contact_person: p.contact_person,
                  category: p.category,
                  email: p.email,
                  phone: p.phone,
                  address: p.address
                }]);

              if (error) throw error;
              fetchData();
              setShowProviderModal(false);
            } catch (error) {
              console.error('Error saving provider:', error);
            }
          }} 
        />
      )}
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-3 w-full px-4 py-3 rounded-2xl transition-all font-medium",
        active 
          ? "bg-[#5A5A40] text-white shadow-lg shadow-[#5A5A40]/20" 
          : "text-[#5A5A40]/60 hover:bg-[#5A5A40]/5 hover:text-[#5A5A40]"
      )}
    >
      {React.cloneElement(icon as React.ReactElement, { className: "w-5 h-5" })}
      {label}
    </button>
  );
}

function Dashboard({ recipes, providers }: { recipes: Recipe[], providers: Provider[] }) {
  const data = [
    { name: 'Lun', recetas: 4 },
    { name: 'Mar', recetas: 7 },
    { name: 'Mie', recetas: 5 },
    { name: 'Jue', recetas: 9 },
    { name: 'Vie', recetas: 12 },
    { name: 'Sab', recetas: 15 },
    { name: 'Dom', recetas: 10 },
  ];

  const categoryData = [
    { name: 'Italiana', value: 400 },
    { name: 'Mexicana', value: 300 },
    { name: 'Francesa', value: 300 },
    { name: 'Asiática', value: 200 },
  ];

  const COLORS = ['#5A5A40', '#8E9299', '#D1D1D1', '#1a1a1a'];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard icon={<Utensils />} label="Total Recetas" value={recipes.length.toString()} color="bg-blue-500" />
        <StatCard icon={<Truck />} label="Proveedores" value={providers.length.toString()} color="bg-emerald-500" />
        <StatCard icon={<Users />} label="Colaboradores" value="12" color="bg-amber-500" />
        <StatCard icon={<TrendingUp />} label="Crecimiento" value="+15%" color="bg-purple-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[32px] border border-black/5 shadow-sm">
          <h3 className="text-xl font-bold font-serif mb-6">Actividad Semanal</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#999', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#999', fontSize: 12 }} />
                <Tooltip 
                  cursor={{ fill: '#f5f5f0' }}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="recetas" fill="#5A5A40" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[32px] border border-black/5 shadow-sm">
          <h3 className="text-xl font-bold font-serif mb-6">Distribución por Categoría</h3>
          <div className="h-[300px] flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }: { icon: React.ReactNode, label: string, value: string, color: string }) {
  return (
    <div className="bg-white p-6 rounded-[24px] border border-black/5 shadow-sm flex items-center gap-4">
      <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-white", color)}>
        {React.cloneElement(icon as React.ReactElement, { className: "w-6 h-6" })}
      </div>
      <div>
        <p className="text-sm text-[#5A5A40]/60 font-medium">{label}</p>
        <p className="text-2xl font-bold text-[#1a1a1a]">{value}</p>
      </div>
    </div>
  );
}

function RecipeGrid({ recipes }: { recipes: Recipe[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {recipes.map(recipe => (
        <motion.div 
          layout
          key={recipe.id}
          className="bg-white rounded-[32px] overflow-hidden border border-black/5 shadow-sm hover:shadow-xl transition-all group"
        >
          <div className="h-48 overflow-hidden relative">
            <img 
              src={recipe.image_url || `https://picsum.photos/seed/${recipe.id}/400/300`} 
              alt={recipe.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-[#5A5A40]">
              {recipe.category}
            </div>
          </div>
          <div className="p-6">
            <h4 className="text-xl font-bold font-serif mb-2">{recipe.title}</h4>
            <p className="text-[#5A5A40]/60 text-sm mb-4 line-clamp-2 italic">{recipe.description}</p>
            
            <div className="space-y-2 mb-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#5A5A40]/40">Ingredientes Clave</p>
              <div className="flex flex-wrap gap-2">
                {recipe.ingredients && recipe.ingredients.slice(0, 3).map((ing, i) => (
                  <span key={i} className="text-xs bg-[#f5f5f0] px-2 py-1 rounded-lg text-[#5A5A40]">
                    {ing.name} ({ing.quantity}{ing.unit})
                  </span>
                ))}
                {recipe.ingredients && recipe.ingredients.length > 3 && (
                  <span className="text-xs text-[#5A5A40]/40">+{recipe.ingredients.length - 3} más</span>
                )}
              </div>
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-black/5">
              <span className="text-sm font-medium text-[#5A5A40]">{recipe.prep_time}</span>
              <button className="text-[#5A5A40] text-sm font-bold hover:underline">Ver Detalles</button>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function RecipeLibrary({ recipes }: { recipes: Recipe[] }) {
  const [searchTerm, setSearchTerm] = useState('');
  const filtered = recipes.filter(r => 
    r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-[32px] border border-black/5 shadow-sm p-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5A5A40]/40 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Buscar en la biblioteca..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-2xl bg-[#f5f5f0] border-none focus:ring-2 focus:ring-[#5A5A40]/20"
          />
        </div>
        <div className="flex gap-2">
          {['Todos', 'Italiana', 'Mexicana', 'Postres'].map(cat => (
            <button key={cat} className="px-4 py-2 rounded-full text-sm font-medium border border-black/5 hover:bg-[#f5f5f0]">
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left border-bottom border-black/5">
              <th className="pb-4 font-serif italic text-[#5A5A40]/40 font-medium">Nombre</th>
              <th className="pb-4 font-serif italic text-[#5A5A40]/40 font-medium">Categoría</th>
              <th className="pb-4 font-serif italic text-[#5A5A40]/40 font-medium">Tiempo</th>
              <th className="pb-4 font-serif italic text-[#5A5A40]/40 font-medium">Fecha</th>
              <th className="pb-4 font-serif italic text-[#5A5A40]/40 font-medium text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {filtered.map(recipe => (
              <tr key={recipe.id} className="group hover:bg-[#f5f5f0]/50 transition-colors">
                <td className="py-4 font-medium">{recipe.title}</td>
                <td className="py-4">
                  <span className="px-3 py-1 rounded-full bg-[#f5f5f0] text-xs font-bold text-[#5A5A40]">
                    {recipe.category}
                  </span>
                </td>
                <td className="py-4 text-[#5A5A40]/60">{recipe.prep_time}</td>
                <td className="py-4 text-[#5A5A40]/60">{new Date(recipe.created_at).toLocaleDateString()}</td>
                <td className="py-4 text-right">
                  <button className="text-[#5A5A40] font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    Editar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ProviderList({ providers }: { providers: Provider[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {providers.map(provider => (
        <div key={provider.id} className="bg-white p-6 rounded-[32px] border border-black/5 shadow-sm flex gap-6 items-start">
          <div className="w-16 h-16 bg-[#f5f5f0] rounded-2xl flex items-center justify-center shrink-0">
            <Truck className="text-[#5A5A40] w-8 h-8" />
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-xl font-bold font-serif">{provider.name}</h4>
              <span className="text-xs font-bold uppercase tracking-widest text-[#5A5A40]/40 bg-[#f5f5f0] px-2 py-1 rounded-lg">
                {provider.category}
              </span>
            </div>
            <p className="text-sm text-[#5A5A40]/60 mb-4">{provider.contact_person}</p>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2 text-[#5A5A40]/80">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5A5A40]/20" />
                {provider.phone}
              </div>
              <div className="flex items-center gap-2 text-[#5A5A40]/80">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5A5A40]/20" />
                {provider.email}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function RecipeModal({ onClose, onSave }: { onClose: () => void, onSave: (r: Partial<Recipe>) => void }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [prep_time, setPrepTime] = useState('');
  const [ingredients, setIngredients] = useState<Ingredient[]>([{ name: '', quantity: '', unit: '' }]);

  const addIngredient = () => setIngredients([...ingredients, { name: '', quantity: '', unit: '' }]);

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-[40px] w-full max-w-2xl max-h-[90vh] overflow-y-auto p-10"
      >
        <h3 className="text-3xl font-bold font-serif mb-8">Nueva Receta</h3>
        
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-[#5A5A40]/40 uppercase tracking-widest mb-2">Nombre</label>
              <input value={title} onChange={e => setTitle(e.target.value)} className="w-full px-5 py-3 rounded-2xl bg-[#f5f5f0] border-none" />
            </div>
            <div>
              <label className="block text-sm font-bold text-[#5A5A40]/40 uppercase tracking-widest mb-2">Categoría</label>
              <input value={category} onChange={e => setCategory(e.target.value)} className="w-full px-5 py-3 rounded-2xl bg-[#f5f5f0] border-none" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-[#5A5A40]/40 uppercase tracking-widest mb-2">Descripción</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} className="w-full px-5 py-3 rounded-2xl bg-[#f5f5f0] border-none h-24" />
          </div>

          <div>
            <div className="flex justify-between items-center mb-4">
              <label className="text-sm font-bold text-[#5A5A40]/40 uppercase tracking-widest">Ingredientes</label>
              <button onClick={addIngredient} className="text-[#5A5A40] text-sm font-bold flex items-center gap-1">
                <Plus className="w-4 h-4" /> Añadir
              </button>
            </div>
            <div className="space-y-3">
              {ingredients.map((ing, i) => (
                <div key={i} className="grid grid-cols-3 gap-3">
                  <input 
                    placeholder="Nombre" 
                    className="px-4 py-2 rounded-xl bg-[#f5f5f0] border-none text-sm"
                    value={ing.name}
                    onChange={e => {
                      const newIngs = [...ingredients];
                      newIngs[i].name = e.target.value;
                      setIngredients(newIngs);
                    }}
                  />
                  <input 
                    placeholder="Cant." 
                    className="px-4 py-2 rounded-xl bg-[#f5f5f0] border-none text-sm"
                    value={ing.quantity}
                    onChange={e => {
                      const newIngs = [...ingredients];
                      newIngs[i].quantity = e.target.value;
                      setIngredients(newIngs);
                    }}
                  />
                  <input 
                    placeholder="Unidad" 
                    className="px-4 py-2 rounded-xl bg-[#f5f5f0] border-none text-sm"
                    value={ing.unit}
                    onChange={e => {
                      const newIngs = [...ingredients];
                      newIngs[i].unit = e.target.value;
                      setIngredients(newIngs);
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-4 pt-6">
            <button 
              onClick={onClose}
              className="flex-1 py-4 rounded-full font-bold text-[#5A5A40] border border-black/5 hover:bg-[#f5f5f0]"
            >
              Cancelar
            </button>
            <button 
              onClick={() => onSave({ title, category, description, prep_time: '30 min', ingredients })}
              className="flex-1 py-4 rounded-full font-bold bg-[#5A5A40] text-white hover:bg-[#4A4A30] shadow-lg shadow-[#5A5A40]/20"
            >
              Guardar Receta
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ProviderModal({ onClose, onSave }: { onClose: () => void, onSave: (p: Partial<Provider>) => void }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [contact_person, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-[40px] w-full max-w-md p-10"
      >
        <h3 className="text-3xl font-bold font-serif mb-8">Nuevo Proveedor</h3>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-[#5A5A40]/40 uppercase tracking-widest mb-2">Nombre de Empresa</label>
            <input value={name} onChange={e => setName(e.target.value)} className="w-full px-5 py-3 rounded-2xl bg-[#f5f5f0] border-none" />
          </div>
          <div>
            <label className="block text-sm font-bold text-[#5A5A40]/40 uppercase tracking-widest mb-2">Categoría</label>
            <input value={category} onChange={e => setCategory(e.target.value)} className="w-full px-5 py-3 rounded-2xl bg-[#f5f5f0] border-none" placeholder="Ej. Vegetales, Cárnicos" />
          </div>
          <div>
            <label className="block text-sm font-bold text-[#5A5A40]/40 uppercase tracking-widest mb-2">Persona de Contacto</label>
            <input value={contact_person} onChange={e => setContactPerson(e.target.value)} className="w-full px-5 py-3 rounded-2xl bg-[#f5f5f0] border-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-[#5A5A40]/40 uppercase tracking-widest mb-2">Email</label>
              <input value={email} onChange={e => setEmail(e.target.value)} className="w-full px-5 py-3 rounded-2xl bg-[#f5f5f0] border-none" />
            </div>
            <div>
              <label className="block text-sm font-bold text-[#5A5A40]/40 uppercase tracking-widest mb-2">Teléfono</label>
              <input value={phone} onChange={e => setPhone(e.target.value)} className="w-full px-5 py-3 rounded-2xl bg-[#f5f5f0] border-none" />
            </div>
          </div>

          <div className="flex gap-4 pt-6">
            <button 
              onClick={onClose}
              className="flex-1 py-4 rounded-full font-bold text-[#5A5A40] border border-black/5 hover:bg-[#f5f5f0]"
            >
              Cancelar
            </button>
            <button 
              onClick={() => onSave({ name, category, contact_person, email, phone, address: '' })}
              className="flex-1 py-4 rounded-full font-bold bg-[#5A5A40] text-white hover:bg-[#4A4A30] shadow-lg shadow-[#5A5A40]/20"
            >
              Guardar
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
