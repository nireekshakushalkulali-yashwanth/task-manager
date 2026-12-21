package com.taskmanager.service;

import com.taskmanager.dto.TaskRequestDTO;
import com.taskmanager.dto.TaskResponseDTO;

import java.util.List;

public interface ITaskService {

    TaskResponseDTO createTask(TaskRequestDTO requestDTO);

    List<TaskResponseDTO> getAllTasks();

    TaskResponseDTO getTaskById(Long taskId);

    TaskResponseDTO updateTask(Long taskId, TaskRequestDTO requestDTO);

    void deleteTask(Long taskId);

    List<TaskResponseDTO> getTasksByStatus(String status);
}
