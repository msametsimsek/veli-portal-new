import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

interface ChartDataPoint {
  name: string; // e.g. "Deneme 1"
  "Başarı %": number;
  "Genel Net": number;
}

interface ExamTrendChartProps {
  data: ChartDataPoint[];
}

export default function ExamTrendChart({ data }: ExamTrendChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center bg-gray-50 rounded-xl border border-dashed border-gray-200">
        <span className="text-sm text-gray-500 font-medium">Yeterli deneme verisi bulunmuyor.</span>
      </div>
    );
  }

  return (
    <div className="w-full h-80 bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
      <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-blue-600 block"></span>
        Zaman İçindeki Gelişim Grafiği (Son 20 Deneme Net & Başarı Oranı)
      </h3>
      <div className="w-full h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
            <XAxis 
              dataKey="name" 
              stroke="#9ca3af" 
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="#9ca3af" 
              fontSize={11}
              tickLine={false}
              axisLine={false}
              domain={[0, 100]}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#ffffff', 
                border: '1px solid #f3f4f6', 
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
              }}
              labelStyle={{ fontWeight: 'bold', color: '#111827', fontSize: '12px' }}
              itemStyle={{ fontSize: '12px' }}
            />
            <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
            <Line 
              type="monotone" 
              dataKey="Başarı %" 
              stroke="#3b82f6" // blue-500
              strokeWidth={3} 
              activeDot={{ r: 6 }} 
              dot={{ r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="Genel Net" 
              stroke="#10b981" // emerald-500
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
