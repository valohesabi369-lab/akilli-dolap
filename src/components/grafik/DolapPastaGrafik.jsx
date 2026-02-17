import { useStore } from '../../store/useStore';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export function DolapPastaGrafik() {
  const urunler = useStore((s) => s.urunler);

  // Veriyi kategorilere göre grupla
  const kategoriVerisi = urunler.reduce((acc, urun) => {
    const varolan = acc.find((item) => item.name === urun.kategori);
    if (varolan) {
      varolan.value += 1;
    } else {
      acc.push({ name: urun.kategori || 'Diğer', value: 1 });
    }
    return acc;
  }, []);

  // Modern Renk Paleti
  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

  if (urunler.length === 0) {
    return (
      <div className="flex h-40 items-center justify-center text-slate-400 text-sm italic">
        Grafik oluşturmak için ürün ekleyin...
      </div>
    );
  }

  return (
    <div className="w-full h-[250px] mt-2">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={kategoriVerisi}
            cx="50%"
            cy="50%"
            innerRadius={60}  // Ortası boş (Donut Chart) daha modern durur
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {kategoriVerisi.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
          />
          <Legend iconType="circle" verticalAlign="bottom" height={36}/>
        </PieChart>
      </ResponsiveContainer>
      
      <div className="text-center mt-2">
        <p className="text-xs text-slate-500 font-medium">
          Toplam <span className="text-blue-600 font-bold">{urunler.length}</span> parça ürün stokta.
        </p>
      </div>
    </div>
  );
}