package com.taskmanager.dto;

import com.taskmanager.entity.TaskStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TaskRequestDTO {

    @NotBlank(message = "Task name is required")
    @Size(max = 150, message = "Task name must be at most 150 characters")
    private String taskName;

    @Size(max = 1000, message = "Description must be at most 1000 characters")
    private String description;

    private LocalDate dueDate;

    private TaskStatus status;
}
