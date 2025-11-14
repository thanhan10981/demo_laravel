<?php

namespace App\Http\Controllers;

use App\Models\Employee;
use Illuminate\Http\Request;

use function Psy\debug;

class EmployeeController extends Controller
{
    // GET /api/employees
    public function index()
    {
        return Employee::all();
    }

    // POST /api/employees
    public function store(Request $request)
    {
        $employee = Employee::create($request->all());
        return response()->json($employee, 201);
    }

    // GET /api/employees/{id}
    public function show($id)
    {
        return Employee::findOrFail($id);
    }

    // PUT /api/employees/{id}
    public function update(Request $request, $id)
    {
        $employee = Employee::findOrFail($id);
        $employee->update($request->all());
        return $employee;
    }

    // DELETE /api/employees/{id}
    public function destroy($id)
    {
        Employee::destroy($id);
        return response()->json(['message' => 'Deleted']);
    }
}
