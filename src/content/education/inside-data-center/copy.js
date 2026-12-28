const lines = `back|Kembali|Back|返回
next|Lanjut|Continue|继续
diagnose|Cari penyebab gangguan|Diagnose the incident|诊断故障
calculation|Rumus simulasi|Simulation formula|模拟公式
change|Perubahan dari beban 25%|Change from 25% load|相对 25% 负载的变化
practice|Latihan pendinginan|Cooling practice|冷却练习
check|Periksa|Check|检查
profile|Profil|Profile|个人主页
close|Tutup|Close|关闭
local|Hanya di perangkat ini|On this device only|仅保存在此设备
error|Penyimpanan tidak tersedia. Progres hanya untuk sesi ini.|Storage unavailable. Progress lasts for this session only.|存储不可用，进度仅在本次会话有效。
badge|Penjelajah Pusat Data|Data Center Explorer|数据中心探索者
empty|Selesaikan misi untuk mendapatkan lencana.|Complete the mission to earn your badge.|完成任务即可获得徽章。
done|Misi selesai. Daya menghidupkan server, jaringan membawa data, dan pendingin membuang panas.|Mission complete. Power runs the servers, the network carries data and cooling removes heat.|任务完成。电力驱动服务器，网络传输数据，冷却系统排出热量。
parts|Listrik;Rak server;Akselerator;Jaringan;Pendingin|Power;Server racks;Accelerators;Network;Cooling|供电;服务器机架;加速器;网络;冷却
detail|Distribusi listrik memasok server dan peralatan pendukung.;Rak menampung server yang memproses permintaan.;Cip khusus di dalam server mengerjakan banyak perhitungan sekaligus.;Jaringan membawa pertanyaan ke server dan jawaban kembali ke ponsel.;Pendingin memindahkan panas dari peralatan ke lingkungan.|Power distribution feeds servers and supporting equipment.;Racks hold the servers that process requests.;Specialized chips inside servers perform many calculations in parallel.;The network carries questions to servers and answers back to phones.;Cooling moves heat from equipment to the environment.|配电系统为服务器和辅助设备供电。;机架内的服务器处理请求。;服务器内的专用芯片并行执行大量计算。;网络将问题传到服务器，再把答案传回手机。;冷却系统把设备产生的热量排到环境中。
paths|Data;Listrik;Panas;Air|Data;Electricity;Heat;Water|数据;电力;热量;水
trace|Ponsel → jaringan → server. Jawaban kembali lewat jaringan.;Pasokan listrik → server, jaringan dan pendingin.;Perangkat → pendingin → lingkungan.;Pada contoh ini air bersirkulasi. Sebagian menguap atau dibuang.|Phone → network → server. Replies return over the network.;Supply → servers, networking and cooling.;Equipment → cooling → environment.;In this example water circulates. Some evaporates or is discharged.|手机 → 网络 → 服务器。答案通过网络返回。;电源 → 服务器、网络和冷却系统。;设备 → 冷却系统 → 环境。;本例中水循环流动，部分蒸发或排出。
load|Simulasi beban|Simulated load|模拟负载
watts|Komputasi;Pendingin;Lainnya;Total|Computing;Cooling;Other;Total|计算;冷却;其他;总计
model|Simulasi ilustratif. Daya komputasi = 20 + 0,8 × beban (%). Pendingin memakai 20% dari daya komputasi. Peralatan lain memakai 8 kW.|Illustrative model. Computing power = 20 + 0.8 × load (%). Cooling adds 20% of computing power and other equipment adds 8 kW.|示例模型。计算功率 = 20 + 0.8 × 负载百分数。冷却功率为计算功率的 20%，其他设备为 8 kW。
watch|Muat YouTube · Inggris|Load YouTube · English|加载 YouTube · 英语
source|Sumber|Source|来源
jobs|Membuang panas;Mengolah permintaan;Menghubungkan pengguna;Memasok energi|Remove heat;Process requests;Connect users;Supply energy|排出热量;处理请求;连接用户;提供能量
cases|Suhu normal. Komputasi lokal berjalan, tetapi koneksi luar terputus.;Jaringan normal. Sebagian server mati dan lebih sedikit tugas bisa berjalan bersamaan.|Temperature is normal. Local jobs run, but the external link is down.;The network works. Some servers are offline and fewer jobs can run at once.|温度正常。本地任务正常运行，但外部连接中断。;网络正常。部分服务器离线，能同时运行的任务减少。
fault|Sistem yang terganggu|Affected system|故障系统
evidence|Bukti utama|Key evidence|关键证据
clues|Kapasitas berkurang;Koneksi luar putus;Suhu naik|Reduced capacity;External link down;Temperature rising|处理能力下降;外部连接中断;温度上升
retry|Periksa kembali|Reconsider|请再检查
hint|Bandingkan kondisi normal dengan gejala baru.|Compare what still works with what changed.|比较正常的部分和出现变化的部分。
another|Kasus lain|Another case|另一个案例
pause|Jeda|Pause|暂停
play|Putar|Play|播放
try|Suhu rak naik, jaringan normal. Sistem mana yang perlu diperiksa?|Rack temperatures rise while the network works. What should you check?|机架温度升高，网络正常。应该检查哪个系统？
nav|Prediksi;Amati;Jelajahi;Aliran;Beban;Misi|Predict;Observe;Explore;Flows;Load;Mission|预测;观察;探索;流向;负载;任务`;
export function copy(lang) {
  const column = ['id','en','zh-CN'].indexOf(lang)+1;
  return Object.fromEntries(lines.split('\n').map(row=>{
    const fields=row.split('|');
    return [fields[0],fields[column]];
  }));
}
