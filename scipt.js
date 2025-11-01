document.querySelectorAll('.addbtn').forEach(btn => {
  btn.addEventListener('click', () => {
    // If form already open under this button, remove it
    if (btn.nextElementSibling && btn.nextElementSibling.classList.contains('input-row')) {
      btn.nextElementSibling.remove();
      return;
    }

    const inputRow = document.createElement('div');
    inputRow.classList.add('input-row');

    inputRow.innerHTML = `
      <input type="text" placeholder="Title">
      <input type="text" placeholder="Description">
      <input type="text" placeholder="Task type (Easy / Medium / Hard)">
      <button class="savebtn">Save</button>
    `;

    btn.insertAdjacentElement('afterend', inputRow);

    const saveBtn = inputRow.querySelector('.savebtn');
    const [titleInput, descInput, typeInput] = inputRow.querySelectorAll('input');

    saveBtn.addEventListener('click', () => {
      const title = titleInput.value.trim();
      const desc = descInput.value.trim();
      const type = typeInput.value.trim().toUpperCase(); // always uppercase

      if (!title && !desc) return;

      // Determine color based on type
      let bgColor = '#ddd';
      if (type === 'EASY') bgColor = '#4acf4fff'; // green
      else if (type === 'MEDIUM') bgColor = '#cfa51dff'; // yellow
      else if (type === 'HARD') bgColor = '#db1b2bff'; // red
      else bgColor = '#8c94a5ff'; // gray for unknown types

      const task = document.createElement('div');
      task.classList.add('task');
      task.draggable = true;

      // Task layout: title, desc, type (bold + uppercase), and delete button
      task.innerHTML = `
        <div class="task-content">
          <strong>${title}</strong>
          <p>${desc}</p>
          <div class="task-footer">
            <span class="task-type"><b>${type || 'UNDEFINED'}</b></span>
            <button class="deletebtn">✖</button>
          </div>
        </div>
      `;
      task.style.backgroundColor = bgColor;

      // Add drag events
      task.addEventListener('dragstart', e => {
        e.dataTransfer.setData('text/plain', '');
        e.dataTransfer.setDragImage(task, 0, 0);
        task.classList.add('dragging');
        window.draggedTask = task;
      });

      task.addEventListener('dragend', () => {
        task.classList.remove('dragging');
        window.draggedTask = null;
      });

      // Delete button functionality
      const deleteBtn = task.querySelector('.deletebtn');
      deleteBtn.addEventListener('click', () => {
        task.remove();
      });

      // Add task to same column
      btn.parentElement.appendChild(task);

      // Remove input form
      inputRow.remove();
    });
  });
});

// Allow dropping into other columns
document.querySelectorAll('.type').forEach(col => {
  col.addEventListener('dragover', e => {
    e.preventDefault();
    col.classList.add('drag-over');
  });

  col.addEventListener('dragleave', () => {
    col.classList.remove('drag-over');
  });

  col.addEventListener('drop', () => {
    col.classList.remove('drag-over');
    if (window.draggedTask) {
      col.appendChild(window.draggedTask);
    }
  });
});
