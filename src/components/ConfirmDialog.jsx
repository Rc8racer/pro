import React from "react";
import { Dialog, DialogContent, DialogActions, Button } from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";

const ConfirmDialog = ({ open, title, content, onConfirm, onCancel }) => {
  return (
    <Dialog open={open} onClose={onCancel}>
      {/* <DialogTitle>{title}</DialogTitle> */}
      <DialogContent>{content}</DialogContent>
      <DialogActions>
        <Button
          onClick={onConfirm}
          variant="contained"
          color="primary"
          startIcon={<CheckIcon />}
        >
          Yes
        </Button>
        <Button
          onClick={onCancel}
          variant="outlined"
          color="primary"
          startIcon={<CloseIcon />}
        >
          No
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmDialog;
