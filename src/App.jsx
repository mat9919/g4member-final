```jsx
import React, { useState, useEffect } from "react";

const App = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [password, setPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
  const [searchTerm, setSearchTerm] = useState("");
  const [showSummary, setShowSummary] = useState(null);
  const [employees, setEmployees] = useState([
    { id: 1, firstName: "สมชาย", lastName: "ใจดี", workDays: Array(31).fill(null), bonuses: { holiday: 0, allowance: 0, diligence: 0, transport: 0 }, deductions: { social: 0, life: 0, advance: 0, equipment: 0 } },
    { id: 2, firstName: "นงนุช", lastName: "สวยใส", workDays: Array(31).fill(null), bonuses: { holiday: 0, allowance: 0, diligence: 0, transport: 0 }, deductions: { social: 0, life: 0, advance: 0, equipment: 0 } },
    { id: 3, firstName: "วิชัย", lastName: "เก่งกล้า", workDays: Array(31).fill(null), bonuses: { holiday: 0, allowance: 0, diligence: 0, transport: 0 }, deductions: { social: 0, life: 0, advance: 0, equipment: 0 } },
  ]);

  const months = [
    "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน",
    "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"
  ];

  const years = Array.from({ length: 10 }, (_, i) => currentYear - 5 + i);

  const handleLogin = () => {
    if (password === "admin") {
      setIsLogin(true);
      setIsAdmin(true);
    } else {
      alert("รหัสผ่านไม่ถูกต้อง");
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    setPassword("");
  };

  const addEmployee = () => {
    const newId = employees.length > 0 ? Math.max(...employees.map(e => e.id)) + 1 : 1;
    setEmployees([...employees, { 
      id: newId, 
      firstName: "ชื่อใหม่", 
      lastName: "สกุลใหม่", 
      workDays: Array(31).fill(null),
      bonuses: { holiday: 0, allowance: 0, diligence: 0, transport: 0 },
      deductions: { social: 0, life: 0, advance: 0, equipment: 0 }
    }]);
  };

  const deleteEmployee = (id) => {
    if (employees.length > 1) {
      setEmployees(employees.filter(emp => emp.id !== id));
    } else {
      alert("ต้องมีพนักงานอย่างน้อย 1 คน");
    }
  };

  const updateEmployeeField = (id, field, value, subField = null) => {
    setEmployees(employees.map(emp => {
      if (emp.id === id) {
        if (subField) {
          return { ...emp, [field]: { ...emp[field], [subField]: value } };
        }
        return { ...emp, [field]: value };
      }
      return emp;
    }));
  };

  const toggleWorkDay = (empId, dayIndex) => {
    if (!isAdmin) return;
    setEmployees(employees.map(emp => {
      if (emp.id === empId) {
        const newWorkDays = [...emp.workDays];
        newWorkDays[dayIndex] = newWorkDays[dayIndex] === 'N' ? 'F' : 'N';
        return { ...emp, workDays: newWorkDays };
      }
      return emp;
    }));
  };

  const getWorkDaysArray = () => {
    const days = [];
    for (let i = 16; i <= 31; i++) {
      days.push(i);
    }
    for (let i = 1; i <= 15; i++) {
      days.push(i);
    }
    return days;
  };

  const calculateSalary = (employee) => {
    const workDays = employee.workDays.filter(day => day === 'N').length;
    let baseSalary = workDays * 600;
    
    // ตรวจสอบโบนัส 7 วันติดต่อกัน
    let consecutiveDays = 0;
    let bonusDays = 0;
    for (let i = 0; i < employee.workDays.length; i++) {
      if (employee.workDays[i] === 'N') {
        consecutiveDays++;
        if (consecutiveDays === 7) {
          bonusDays += 1;
          consecutiveDays = 0; // รีเซ็ตเมื่อได้โบนัสแล้ว
        }
      } else {
        consecutiveDays = 0;
      }
    }
    
    const bonusSalary = bonusDays * 600;
    const totalBonuses = Object.values(employee.bonuses).reduce((a, b) => a + b, 0);
    const totalDeductions = Object.values(employee.deductions).reduce((a, b) => a + b, 0);
    
    return {
      workDays,
      baseSalary,
      bonusDays,
      bonusSalary,
      totalBonuses,
      totalDeductions,
      totalSalary: baseSalary + bonusSalary + totalBonuses - totalDeductions
    };
  };

  const filteredEmployees = employees.filter(emp => 
    `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isLogin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">ระบบลงเวลาทำงาน</h1>
            <p className="text-gray-600">เข้าสู่ระบบ Admin</p>
          </div>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">รหัสผ่าน</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="กรอกรหัสผ่าน"
              />
            </div>
            <button
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
            >
              เข้าสู่ระบบ
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600">
      {/* Header */}
      <div className="bg-white shadow-lg rounded-b-3xl p-4">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <h1 className="text-2xl font-bold text-gray-800">ระบบลงเวลาทำงาน</h1>
          
          <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
            <select
              value={currentMonth}
              onChange={(e) => setCurrentMonth(Number(e.target.value))}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {months.map((month, index) => (
                <option key={index} value={index}>{month}</option>
              ))}
            </select>
            
            <select
              value={currentYear}
              onChange={(e) => setCurrentYear(Number(e.target.value))}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>

          <div className="flex gap-2 w-full sm:w-auto">
            <div className="flex-1">
              <input
                type="text"
                placeholder="ค้นหาพนักงาน..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button
              onClick={() => setIsAdmin(!isAdmin)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
                isAdmin 
                  ? 'bg-red-500 text-white hover:bg-red-600' 
                  : 'bg-green-500 text-white hover:bg-green-600'
              }`}
            >
              {isAdmin ? 'ปิดโหมด Admin' : 'โหมด Admin'}
            </button>
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Admin Controls */}
        {isAdmin && (
          <div className="bg-white rounded-2xl shadow-lg p-4 mb-6">
            <div className="flex flex-wrap gap-3 justify-center">
              <button
                onClick={addEmployee}
                className="bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
              >
                เพิ่มพนักงาน
              </button>
              <button
                onClick={handleLogout}
                className="bg-gray-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
              >
                ออกจากระบบ
              </button>
            </div>
          </div>
        )}

        {/* Employee List */}
        <div className="space-y-4">
          {filteredEmployees.map((employee) => {
            const salary = calculateSalary(employee);
            return (
              <div key={employee.id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                {/* Employee Header */}
                <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <div className="flex-1">
                    {isAdmin ? (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={employee.firstName}
                          onChange={(e) => updateEmployeeField(employee.id, 'firstName', e.target.value)}
                          className="font-semibold text-lg border-b-2 border-blue-500 focus:border-purple-500 outline-none"
                        />
                        <input
                          type="text"
                          value={employee.lastName}
                          onChange={(e) => updateEmployeeField(employee.id, 'lastName', e.target.value)}
                          className="font-semibold text-lg border-b-2 border-blue-500 focus:border-purple-500 outline-none"
                        />
                      </div>
                    ) : (
                      <h3 className="font-semibold text-lg">{employee.firstName} {employee.lastName}</h3>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowSummary(showSummary === employee.id ? null : employee.id)}
                      className="bg-gradient-to-r from-green-400 to-green-600 text-white px-4 py-1 rounded-lg text-sm font-semibold hover:from-green-500 hover:to-green-700 transition-all"
                    >
                      สรุป
                    </button>
                    
                    {isAdmin && (
                      <button
                        onClick={() => deleteEmployee(employee.id)}
                        className="bg-red-500 text-white px-4 py-1 rounded-lg text-sm font-semibold hover:bg-red-600 transition-colors"
                      >
                        ลบ
                      </button>
                    )}
                  </div>
                </div>

                {/* Work Days Grid */}
                <div className="overflow-x-auto">
                  <div className="min-w-max">
                    <div className="flex border-b border-gray-200">
                      {getWorkDaysArray().map((day, index) => (
                        <div
                          key={index}
                          className="w-12 h-12 border-r border-gray-200 flex items-center justify-center"
                        >
                          <span className="text-sm font-medium text-gray-600">{day}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex">
                      {employee.workDays.map((status, index) => (
                        <div
                          key={index}
                          onClick={() => toggleWorkDay(employee.id, index)}
                          className={`w-12 h-12 border-r border-gray-200 flex items-center justify-center cursor-pointer transition-all duration-200 ${
                            status === 'N' 
                              ? 'bg-green-100 hover:bg-green-200' 
                              : status === 'F' 
                                ? 'bg-red-100 hover:bg-red-200' 
                                : 'bg-gray-50 hover:bg-gray-100'
                          }`}
                        >
                          <span className={`font-bold ${
                            status === 'N' ? 'text-green-600' : 
                            status === 'F' ? 'text-red-600' : 'text-gray-400'
                          }`}>
                            {status || '-'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bonus and Deduction Fields */}
                {(isAdmin || Object.values(employee.bonuses).some(v => v > 0) || Object.values(employee.deductions).some(v => v > 0)) && (
                  <div className="p-4 bg-gray-50">
                    <div className="grid grid-cols-2 gap-4">
                      {/* Bonuses */}
                      <div>
                        <h4 className="font-semibold text-sm text-green-700 mb-2">รายได้เพิ่มเติม</h4>
                        {Object.entries(employee.bonuses).map(([key, value]) => (
                          <div key={key} className="flex items-center gap-2 mb-1">
                            <span className="text-xs text-gray-600 whitespace-nowrap">
                              {key === 'holiday' && 'วันหยุดนักขัตฤกษ์'}
                              {key === 'allowance' && 'เบี้ยเลี้ยง'}
                              {key === 'diligence' && 'เบี้ยขยัน'}
                              {key === 'transport' && 'ค่าจราจร'}
                            </span>
                            <input
                              type="number"
                              value={value}
                              onChange={(e) => updateEmployeeField(employee.id, 'bonuses', Number(e.target.value), key)}
                              className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                              placeholder="0"
                              disabled={!isAdmin}
                            />
                          </div>
                        ))}
                      </div>

                      {/* Deductions */}
                      <div>
                        <h4 className="font-semibold text-sm text-red-700 mb-2">รายจ่าย</h4>
                        {Object.entries(employee.deductions).map(([key, value]) => (
                          <div key={key} className="flex items-center gap-2 mb-1">
                            <span className="text-xs text-gray-600 whitespace-nowrap">
                              {key === 'social' && 'ค่าประกันสังคม'}
                              {key === 'life' && 'ค่าประกันชีวิต'}
                              {key === 'advance' && 'ค่าเบิกล่วงหน้า'}
                              {key === 'equipment' && 'ค่าเบิกอุปกรณ์'}
                            </span>
                            <input
                              type="number"
                              value={value}
                              onChange={(e) => updateEmployeeField(employee.id, 'deductions', Number(e.target.value), key)}
                              className="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
                              placeholder="0"
                              disabled={!isAdmin}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Summary Popup */}
        {showSummary && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-96 overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-gray-800">สรุปรายได้</h2>
                  <button
                    onClick={() => setShowSummary(null)}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ×
                  </button>
                </div>
                
                {(() => {
                  const emp = employees.find(e => e.id === showSummary);
                  if (!emp) return null;
                  const salary = calculateSalary(emp);
                  
                  return (
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span>วันทำงาน:</span>
                        <span className="font-semibold">{salary.workDays} วัน</span>
                      </div>
                      <div className="flex justify-between">
                        <span>เงินเดือนพื้นฐาน:</span>
                        <span className="font-semibold">฿{salary.baseSalary.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>โบนัส 7 วันติดต่อกัน:</span>
                        <span className="font-semibold">฿{salary.bonusSalary.toLocaleString()} ({salary.bonusDays} วัน)</span>
                      </div>
                      
                      {salary.totalBonuses > 0 && (
                        <div className="bg-green-50 p-3 rounded-lg mt-2">
                          <div className="font-semibold text-green-700 mb-1">รายได้เพิ่มเติม:</div>
                          {Object.entries(emp.bonuses).map(([key, value]) => 
                            value > 0 && (
                              <div key={key} className="flex justify-between text-sm">
                                <span>
                                  {key === 'holiday' && 'วันหยุดนักขัตฤกษ์'}
                                  {key === 'allowance' && 'เบี้ยเลี้ยง'}
                                  {key === 'diligence' && 'เบี้ยขยัน'}
                                  {key === 'transport' && 'ค่าจราจร'}
                                </span>
                                <span>฿{value.toLocaleString()}</span>
                              </div>
                            )
                          )}
                        </div>
                      )}
                      
                      {salary.totalDeductions > 0 && (
                        <div className="bg-red-50 p-3 rounded-lg mt-2">
                          <div className="font-semibold text-red-700 mb-1">รายจ่าย:</div>
                          {Object.entries(emp.deductions).map(([key, value]) => 
                            value > 0 && (
                              <div key={key} className="flex justify-between text-sm">
                                <span>
                                  {key === 'social' && 'ค่าประกันสังคม'}
                                  {key === 'life' && 'ค่าประกันชีวิต'}
                                  {key === 'advance' && 'ค่าเบิกล่วงหน้า'}
                                  {key === 'equipment' && 'ค่าเบิกอุปกรณ์'}
                                </span>
                                <span>฿{value.toLocaleString()}</span>
                              </div>
                            )
                          )}
                        </div>
                      )}
                      
                      <div className="border-t pt-3 mt-3">
                        <div className="flex justify-between text-lg font-bold">
                          <span>รวมทั้งหมด:</span>
                          <span className="text-green-600">฿{salary.totalSalary.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
```