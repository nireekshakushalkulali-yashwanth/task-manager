package com.taskmanager.service.impl;

import com.taskmanager.dto.TaskRequestDTO;
import com.taskmanager.dto.TaskResponseDTO;
import com.taskmanager.entity.Task;
import com.taskmanager.entity.TaskStatus;
import com.taskmanager.exception.InvalidTaskStatusException;
import com.taskmanager.exception.ResourceNotFoundException;
import com.taskmanager.repository.TaskRepository;
import com.taskmanager.service.ITaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class TaskServiceImpl implements ITaskService {

    @Autowired
    private TaskRepository taskRepository;

    @Override
    public TaskResponseDTO createTask(TaskRequestDTO requestDTO) {
        Task task = Task.builder()
                .taskName(requestDTO.getTaskName().trim())
                .description(requestDTO.getDescription() != null ? requestDTO.getDescription().trim() : null)
                .dueDate(requestDTO.getDueDate())
                .status(requestDTO.getStatus() != null ? requestDTO.getStatus() : TaskStatus.PENDING)
                .build();

        Task savedTask = taskRepository.save(task);
        return mapToResponseDTO(savedTask);
    }

    @Override
    public List<TaskResponseDTO> getAllTasks() {
        return taskRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::mapToResponseDTO)
                .collect(Collectors.toList());
    }

    @Override
    public TaskResponseDTO getTaskById(Long taskId) {
        Task task = findTaskOrThrow(taskId);
        return mapToResponseDTO(task);
    }

    @Override
    public TaskResponseDTO updateTask(Long taskId, TaskRequestDTO requestDTO) {
        Task existingTask = findTaskOrThrow(taskId);

        existingTask.setTaskName(requestDTO.getTaskName().trim());
        existingTask.setDescription(requestDTO.getDescription() != null ? requestDTO.getDescription().trim() : null);
        existingTask.setDueDate(requestDTO.getDueDate());
        if (requestDTO.getStatus() != null) {
            existingTask.setStatus(requestDTO.getStatus());
        }

        Task updatedTask = taskRepository.save(existingTask);
        return mapToResponseDTO(updatedTask);
    }

    @Override
    public void deleteTask(Long taskId) {
        Task existingTask = findTaskOrThrow(taskId);
        taskRepository.delete(existingTask);
    }

    @Override
    public List<TaskResponseDTO> getTasksByStatus(String status) {
        TaskStatus taskStatus = parseStatus(status);
        return taskRepository.findByStatusOrderByCreatedAtDesc(taskStatus)
                .stream()
                .map(this::mapToResponseDTO)
                .collect(Collectors.toList());
    }

    private Task findTaskOrThrow(Long taskId) {
        return taskRepository.findById(taskId)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with ID: " + taskId));
    }

    private TaskStatus parseStatus(String status) {
        if (status == null || status.trim().isEmpty()) {
            throw new InvalidTaskStatusException("Task status must not be empty");
        }
        String normalized = status.trim().toUpperCase().replace("-", "_").replace(" ", "_");
        try {
            return TaskStatus.valueOf(normalized);
        } catch (IllegalArgumentException ex) {
            throw new InvalidTaskStatusException(
                    "Invalid status '" + status + "'. Allowed values: PENDING, IN_PROGRESS, COMPLETED"
            );
        }
    }

    private TaskResponseDTO mapToResponseDTO(Task task) {
        return TaskResponseDTO.builder()
                .taskId(task.getTaskId())
                .taskName(task.getTaskName())
                .description(task.getDescription())
                .dueDate(task.getDueDate())
                .status(task.getStatus())
                .createdAt(task.getCreatedAt())
                .build();
    }
}
