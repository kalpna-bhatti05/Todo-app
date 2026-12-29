import Task from "../models/taskmodels.js";

export const taskUser = async (req, res) => {
    try {
        const { task } = req.body;

        const newTask = new Task({ task });
         await newTask.save();

                return res.status(201).json({
      message: "Task added successfully",
      newTask
      
});
    }
    catch (error) {
        return res.status(500).json({
      message: "server error message",
      error: error.message

});

    }
};


export const getUser = async (req, res) => {
    try {
        const tasks = await Task.find();

        return res.status(200).json({
            message: "All tasks fetched successfully",
            tasks
        });
    }
    catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};
//  delete
 
export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;

        const task = await Task.findByIdAndDelete(id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        return res.status(200).json({
            message: "Task deleted successfully",
            task
        });
    }
    catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}
export const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { task } = req.body;

        const updatedTask = await Task.findByIdAndUpdate(
            id,
            { task },
            { new: true, runValidators: true }
        );

        if (!updatedTask) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        return res.status(200).json({
            message: "Task updated successfully",
            updatedTask
        });
    }
    catch (error) {
        return res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};